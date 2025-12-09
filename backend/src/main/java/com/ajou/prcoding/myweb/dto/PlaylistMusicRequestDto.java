package com.ajou.prcoding.myweb.dto;


import com.ajou.prcoding.myweb.entity.FavoriteMusic;
import com.ajou.prcoding.myweb.entity.PlaylistMusic;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

import javax.persistence.Column;
import javax.persistence.Id;


@Getter
@Setter
@ToString
public class PlaylistMusicRequestDto {

    private String collectionId;
    private String collectionType;
    private String artistId;
    private String artistName;
    private String artistViewUrl;
    private String collectionName;
    private String collectionViewUrl;
    private String collectionCensoredName;
    private String artworkUrl100;
    private String playlistName;
    public PlaylistMusic toEntity() {
        PlaylistMusic music = new PlaylistMusic();
        music.setCollectionId(this.collectionId);
        music.setCollectionType(this.collectionType);
        music.setArtistId(this.artistId);
        music.setArtistName(this.artistName);
        music.setArtistViewUrl(this.artistViewUrl);
        music.setCollectionName(this.collectionName);
        music.setCollectionViewUrl(this.collectionViewUrl);
        music.setCollectionCensoredName(this.collectionCensoredName);
        music.setArtworkUrl100(this.artworkUrl100);
        music.setPlaylistName(this.playlistName);
        return music;
    }
}
