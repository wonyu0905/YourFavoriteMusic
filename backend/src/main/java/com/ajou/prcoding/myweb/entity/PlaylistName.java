package com.ajou.prcoding.myweb.entity;

import lombok.*;

import javax.persistence.Column;
import java.io.Serializable;

@AllArgsConstructor
@NoArgsConstructor
//@Entity
//@Table(name="PlaylistName")
//@Getter
//@Setter
//@ToString
public class PlaylistName implements Serializable {

    @Column private String playlistName;
    @Column private String collectionId;
}
