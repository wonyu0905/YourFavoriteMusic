import React, { useState, useEffect } from "react";
import axios from "axios";
import { withStyles } from "@material-ui/core/styles";

import MusicList from "./MusicList";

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

const LikeList = () => {
  const [like_list, setLike_list] = useState([]);

  useEffect(() => {
    axios
      .get(`/likes`)
      .then((res) => {
        const result = res.data;
        // console.log("likeList!");
        // console.log(result);
        setLike_list(result);
      })
      .catch((error) => console.log(error));
  }, []);

  return (
    <div>
      <MusicList list={like_list}></MusicList>
    </div>
  );
};
export default withStyles(styles)(LikeList);
