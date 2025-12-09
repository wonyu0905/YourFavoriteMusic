import React, { useEffect, useState } from "react";
import axios from "axios";
import { withStyles } from "@material-ui/core/styles";
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  IconButton,
  CardMedia,
  Box,
  Drawer,
  Grid,
} from "@material-ui/core";

import { Favorite, FavoriteBorder, FullscreenExit } from "@material-ui/icons";

import List from "@material-ui/core/List";
import Divider from "@material-ui/core/Divider";
import ListItem from "@material-ui/core/ListItem";
import ListItemIcon from "@material-ui/core/ListItemIcon";
import ListItemText from "@material-ui/core/ListItemText";
import InboxIcon from "@material-ui/icons/MoveToInbox";
import MailIcon from "@material-ui/icons/Mail";
import Icon from "@material-ui/core/Icon";

import SnackbarMsg from "./snackmsg";

const styles = (theme) => ({
  content: {
    maxWidth: 422,
  },
  layout: {
    display: "flex",
    justifyContent: "center",
  },
  card: {
    display: "flex",
    justifyContent: "space-between",
    minWidth: 275,
    maxWidth: 600,
    marginBottom: 20,
    marginLeft: "auto",
    marginRight: "auto",
  },
  box: {
    display: "flex",
    flexDirection: "column",
  },
  media: {
    maxWidth: 146,
    minWidth: 146,
  },
  fullList: {
    width: "auto",
  },
});

function MusicList(props) {
  const [likes, setLikes] = useState([]);
  const [snackbar, setSnackbar] = useState({});
  const [drawer, setDrawer] = useState(false);
  const [album, setAlbum] = useState({});

  useEffect(() => {
    axios
      .get(`/likes`)
      .then((res) => {
        //console.log(res);
        const result = res.data;
        setLikes(result);
      })
      .catch((error) => console.log(error));
  }, []);

  const toggleFavorite = (item) => () => {
    const likeItem = {
      artistId: item.artistId,
      artistName: item.artistName,
      artistViewUrl: item.artistViewUrl,
      collectionId: item.collectionId,
      collectionName: item.collectionName,
      collectionType: item.collectionType,
      collectionViewUrl: item.collectionViewUrl,
      collectionCensoredName: item.collectionCensoredName,
      artworkUrl100: item.artworkUrl100,
    };
    const filterLikes = likes.filter(
      (like) => like.collectionId != item.collectionId
    );
    if (likes.length != filterLikes.length) {
      setLikes(filterLikes);
      axios
        .delete(`/likes/${item.collectionId}`)
        .then((res) => {
          console.log("delete!");
          // console.log(res);
        })
        .catch((error) => console.log(error));
    } else {
      setLikes([...likes, likeItem]);
      axios
        .post(`/likes`, {
          artistId: item.artistId,
          artistName: item.artistName,
          artistViewUrl: item.artistViewUrl,
          collectionId: item.collectionId,
          collectionName: item.collectionName,
          collectionType: item.collectionType,
          collectionViewUrl: item.collectionViewUrl,
          collectionCensoredName: item.collectionCensoredName,
          artworkUrl100: item.artworkUrl100,
        })
        .then((res) => {
          console.log("post!");
          // console.log(res);
        })
        .catch((error) => console.log(error));
    }
    setSnackbar({ open: true, msg: `id ${item.collectionId} clicked` });
  };

  //플레이리스트
  const toggleDrawer = (open, item) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    //console.log(item);
    setDrawer(open);
    setAlbum(item);
  };

  const addPlaylist = (PlaylistName, music) => {
    if (music == undefined) {
      //colId = 0;
      console.log("I can't find album");
    } else {
      axios
        .post(`/playlist`, {
          artistId: music.artistId,
          artistName: music.artistName,
          artistViewUrl: music.artistViewUrl,
          collectionId: music.collectionId,
          collectionName: music.collectionName,
          collectionType: music.collectionType,
          collectionViewUrl: music.collectionViewUrl,
          collectionCensoredName: music.collectionCensoredName,
          artworkUrl100: music.artworkUrl100,
          playlistName: PlaylistName,
        })
        .then((res) => {
          console.log("add playlist!");
          // console.log(res);
        })
        .catch((error) => console.log(error));
    }
  };

  const list = (item) => {
    return (
      <div
        className="auto"
        role="presentation"
        onClick={toggleDrawer(false, item)}
        onKeyDown={toggleDrawer(false, item)}
      >
        <List>
          <ListItem key={"Add into play list!"}>
            <ListItemText primary={"Add into play list!"} />
          </ListItem>
        </List>
        <Divider />
        <List>
          {["playlist1", "playlist2", "playlist3"].map((text, index) => (
            <ListItem button key={text} onClick={() => addPlaylist(text, item)}>
              <ListItemIcon>
                <InboxIcon />
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItem>
          ))}
        </List>
      </div>
    );
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setSnackbar({ open: false, msg: "" });
  };

  const { classes } = props;
  return (
    <div>
      <Grid container spacing={2}>
        {props.list.map((item) => {
          return (
            <Grid item xs={4}>
              <Card key={item.collectionId} className={classes.card}>
                <Box className={classes.box}>
                  <CardContent className={classes.content}>
                    <Typography variant="subtitle1">
                      {" "}
                      {item.artistName}
                    </Typography>
                    <Typography variant="subtitle2">
                      {" "}
                      {item.collectionCensoredName}
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <IconButton onClick={toggleFavorite(item)}>
                      {likes.filter(
                        (like) => like.collectionId == item.collectionId
                      ).length ? (
                        <Favorite />
                      ) : (
                        <FavoriteBorder />
                      )}
                    </IconButton>
                    <IconButton onClick={toggleDrawer(true, item)}>
                      <Icon color="primary">add_circle</Icon>
                    </IconButton>
                  </CardActions>
                </Box>
                <CardMedia
                  component="img"
                  className={classes.media}
                  image={item.artworkUrl100}
                  alt="album img"
                ></CardMedia>
              </Card>
            </Grid>
          );
        })}
      </Grid>
      <SnackbarMsg
        open={snackbar.open}
        message={snackbar.msg}
        onClose={handleSnackbarClose}
      ></SnackbarMsg>
      <Drawer anchor="bottom" open={drawer} onClose={toggleDrawer(false)}>
        {list(album)}
      </Drawer>
    </div>
  );
}

export default withStyles(styles)(MusicList);
