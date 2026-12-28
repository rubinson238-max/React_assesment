import React from 'react'
import Grid from '@mui/material/Grid';

function Three() {
  return (
      <Grid container style={{height:"auto",width:"100%",backgroundColor:"pink",display:"flex",justifyContent:"center", alignItems:"center"}}>
            <Grid  size={{ xl:2,lg:3, md:4,sm: 6, xs:10}} style={{height:"250px",backgroundColor:"red",borderRadius: "8px"}}>Course Name : AAA <br/> Trainer:bbb <br/> Duration:ccc</Grid>
            <Grid  size={{ xl:2,lg:3, md:4,sm: 6, xs:10}} style={{height:"250px",backgroundColor:"blue",borderRadius: "8px"}}>Course Name : AAA <br/> Trainer:bbb <br/> Duration:ccc</Grid>
            <Grid  size={{ xl:2,lg:3, md:4,sm: 6, xs:10}} style={{height:"250px",backgroundColor:"green",borderRadius: "8px"}}>Course Name : AAA <br/> Trainer:bbb <br/> Duration:ccc</Grid>
            <Grid  size={{ xl:2,lg:3, md:4,sm: 6, xs:10}} style={{height:"250px",backgroundColor:"yellow",borderRadius: "8px"}}>Course Name : AAA <br/> Trainer:bbb <br/> Duration:ccc</Grid>
            <Grid  size={{ xl:2,lg:3, md:4,sm: 6, xs:10}} style={{height:"250px",backgroundColor:"pink",borderRadius: "8px"}}>Course Name : AAA <br/> Trainer:bbb <br/> Duration:ccc</Grid>
            <Grid  size={{ xl:2,lg:3, md:4,sm: 6, xs:10}} style={{height:"250px",backgroundColor:"Grey",borderRadius: "8px"}}>Course Name : AAA <br/> Trainer:bbb <br/> Duration:ccc</Grid>
   </Grid>
  )
}

export default Three
