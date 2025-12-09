package com.ajou.prcoding.myweb;

import com.ajou.prcoding.myweb.dto.FavoriteMusicRequestDto;
import com.ajou.prcoding.myweb.dto.MusicList;
import com.ajou.prcoding.myweb.dto.PlaylistMusicRequestDto;
import com.ajou.prcoding.myweb.entity.FavoriteMusic;
import com.ajou.prcoding.myweb.entity.PlaylistMusic;
import com.ajou.prcoding.myweb.repository.FavoriteRepository;
import com.ajou.prcoding.myweb.service.MusicService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.io.IOException;
import java.util.List;


@RestController
public class MyWebController {

    @Autowired
    MusicService service;

    @GetMapping(value="/musicSearch/{name}")
    public MusicList musicSearchByPath(@PathVariable String name){
        return service.searchMusic(name);
    }

    @GetMapping(value="/musicSearch")
    public MusicList musicSearchByParam(@RequestParam(value="term") String name) {
        return service.searchMusic(name);
    }

    @GetMapping(value="/likes")  //Get Favorite Music list from Database
    public List<FavoriteMusic> getLikes() {
        return service.getLikes();
    }

    @PostMapping(value="/likes")
    public int postLikes(@RequestBody FavoriteMusicRequestDto favorite) {
        return service.saveFavorite(favorite);
    }

    @DeleteMapping(value="/likes/{id}")
    public int deleteFavorite(@PathVariable String id) {
        return service.deleteFavorite(id);
    }

    @GetMapping(value="/playlist")
    public List<PlaylistMusic> getPlaylist() {
        return service.getPlaylist();
    }

    @PostMapping(value="/playlist")
    public int postPlaylist(@RequestBody PlaylistMusicRequestDto playlistMusic) {
        return service.savePlaylist(playlistMusic);
    }
    @DeleteMapping(value="/playlist/{id}")
    public int deletePlaylist(@PathVariable String id) {
        return service.deletePlaylist(id);
    }

}
