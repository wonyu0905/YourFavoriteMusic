import React, { useEffect, useState } from "react";
import axios from "axios";

import { withStyles } from "@material-ui/core/styles";

import ListSubheader from "@material-ui/core/ListSubheader";
import List from "@material-ui/core/List";
import ListItem from "@material-ui/core/ListItem";
import ListItemIcon from "@material-ui/core/ListItemIcon";
import ListItemText from "@material-ui/core/ListItemText";
import Collapse from "@material-ui/core/Collapse";
import InboxIcon from "@material-ui/icons/MoveToInbox";
import ExpandLess from "@material-ui/icons/ExpandLess";
import ExpandMore from "@material-ui/icons/ExpandMore";
import StarBorder from "@material-ui/icons/StarBorder";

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
  root: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: theme.palette.background.paper,
  },
  nested: {
    paddingLeft: theme.spacing(5),
  },
});

function Playlist() {
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [open3, setOpen3] = useState(false);
  const [playlist1_list, setPlaylist1_list] = useState([]);
  const [playlist2_list, setPlaylist2_list] = useState([]);
  const [playlist3_list, setPlaylist3_list] = useState([]);

  useEffect(() => {
    axios
      .get(`/playlist`)
      .then((res) => {
        //console.log(res);
        const result = res.data;

        setPlaylist1_list(
          result.filter((item) => item.playlistName == "playlist1")
        );
        setPlaylist2_list(
          result.filter((item) => item.playlistName == "playlist2")
        );
        setPlaylist3_list(
          result.filter((item) => item.playlistName == "playlist3")
        );
      })
      .catch((error) => console.log(error));
  }, []);

  const handleClick1 = () => {
    setOpen1(!open1);
  };
  const handleClick2 = () => {
    setOpen2(!open2);
  };
  const handleClick3 = () => {
    setOpen3(!open3);
  };

  return (
    <div>
      <List
        component="nav"
        aria-labelledby="nested-list-subheader"
        subheader={
          <ListSubheader component="div" id="nested-list-subheader">
            Your Playlists
          </ListSubheader>
        }
        className={styles.root}
      >
        <ListItem button onClick={handleClick1}>
          <ListItemIcon>
            <InboxIcon />
          </ListItemIcon>
          <ListItemText primary="playlist1" />
          {open1 ? <ExpandLess /> : <ExpandMore />}
        </ListItem>
        {playlist1_list.map((item) => (
          <Collapse in={open1} unmountOnExit>
            <List component="div">
              <ListItem button className={styles.nested}>
                <ListItemIcon>
                  <StarBorder />
                </ListItemIcon>
                <ListItemText primary={item.collectionCensoredName} />
              </ListItem>
            </List>
          </Collapse>
        ))}
        <ListItem button onClick={handleClick2}>
          <ListItemIcon>
            <InboxIcon />
          </ListItemIcon>
          <ListItemText primary="playlist2" />
          {open2 ? <ExpandLess /> : <ExpandMore />}
        </ListItem>
        {playlist2_list.map((item) => (
          <Collapse in={open2} unmountOnExit>
            <List component="div">
              <ListItem button className={styles.nested}>
                <ListItemIcon>
                  <StarBorder />
                </ListItemIcon>
                <ListItemText primary={item.collectionCensoredName} />
              </ListItem>
            </List>
          </Collapse>
        ))}
        <ListItem button onClick={handleClick3}>
          <ListItemIcon>
            <InboxIcon />
          </ListItemIcon>
          <ListItemText primary="playlist3" />
          {open3 ? <ExpandLess /> : <ExpandMore />}
        </ListItem>
        {playlist3_list.map((item) => (
          <Collapse in={open3} unmountOnExit>
            <List component="div">
              <ListItem button className={styles.nested}>
                <ListItemIcon>
                  <StarBorder />
                </ListItemIcon>
                <ListItemText primary={item.collectionCensoredName} />
              </ListItem>
            </List>
          </Collapse>
        ))}
      </List>
    </div>
  );
}
export default withStyles(styles)(Playlist);
