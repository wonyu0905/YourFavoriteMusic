package com.ajou.prcoding.myweb.repository;

import com.ajou.prcoding.myweb.entity.FavoriteMusic;
import com.ajou.prcoding.myweb.entity.PlaylistMusic;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PlaylistRepository extends JpaRepository<PlaylistMusic, String> {
    List<PlaylistMusic> findAll();

    void deleteById(String id);
}
