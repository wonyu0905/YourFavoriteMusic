package com.ajou.prcoding.myweb.service;

import com.ajou.prcoding.myweb.dto.FavoriteMusicRequestDto;
import com.ajou.prcoding.myweb.dto.MusicList;
import com.ajou.prcoding.myweb.dto.PlaylistMusicRequestDto;
import com.ajou.prcoding.myweb.entity.FavoriteMusic;
import com.ajou.prcoding.myweb.entity.PlaylistMusic;
import com.ajou.prcoding.myweb.repository.FavoriteRepository;
import com.ajou.prcoding.myweb.repository.PlaylistRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;

import java.io.IOException;
import java.util.List;

@Service
@Transactional
@RequiredArgsConstructor
public class MusicService {
    private final FavoriteRepository albumsRepo;
    private final PlaylistRepository p_albumsRepo;
    RestTemplate restTemplate = new RestTemplate();


    public MusicList searchMusic(String name) {
        try {
            String response = restTemplate.getForObject("https://itunes.apple.com/search?term="+name+"&entity=album", String.class);
            ObjectMapper mapper = new ObjectMapper();
            MusicList list = mapper.readValue(response, MusicList.class);
            System.out.println(list.getResultCount());
            return list;
        } catch(IOException e) {
            System.out.println(e.toString());
            return null;
        }
    }

    public List<FavoriteMusic> getLikes() {

        try {
            return albumsRepo.findAll();

        } catch (Exception e) {
            System.out.println(e.toString());
            return null;
        }

    }

    public int saveFavorite(FavoriteMusicRequestDto favorite) {
        FavoriteMusic music = albumsRepo.save(favorite.toEntity());
        if(music != null) {
            return 1;
        }
        else {
            return 0;
        }

    }

    public int deleteFavorite(String id){
        //FavoriteMusic music = albumsRepo.getById(id);
        try {
            albumsRepo.deleteById(id);
            return 1;

        } catch (Exception e) {
            System.out.println(e.toString());
            return 0;
        }
    }

    public List<PlaylistMusic> getPlaylist() {

        try {
            return p_albumsRepo.findAll();

        } catch (Exception e) {
            System.out.println(e.toString());
            return null;
        }

    }

    public int savePlaylist(PlaylistMusicRequestDto playlistMusic) {
        PlaylistMusic music = p_albumsRepo.save(playlistMusic.toEntity());
        if(music != null) {
            return 1;
        }
        else {
            return 0;
        }

    }

    public int deletePlaylist(String id){
        //FavoriteMusic music = albumsRepo.getById(id);
        try {
            p_albumsRepo.deleteById(id);
            return 1;

        } catch (Exception e) {
            System.out.println(e.toString());
            return 0;
        }
    }

}
