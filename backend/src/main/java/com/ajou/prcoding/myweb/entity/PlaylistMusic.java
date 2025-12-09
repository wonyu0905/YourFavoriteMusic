package com.ajou.prcoding.myweb.entity;

import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

import javax.persistence.*;

@Entity
@Table(name="PlaylistMusic")
@Getter
@Setter
@ToString
@IdClass(PlaylistName.class)
public class PlaylistMusic {
    @Id @Column private String collectionId;
    @Id @Column private String playlistName;
    @Column private String collectionType;
    @Column private String artistId;
    @Column private String artistName;
    @Column private String artistViewUrl;
    @Column private String collectionName;
    @Column private String collectionViewUrl;
    @Column private String collectionCensoredName;
    @Column private String artworkUrl100;
}
