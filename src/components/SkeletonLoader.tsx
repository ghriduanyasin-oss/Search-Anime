import { Grid, Skeleton } from "@mui/material";

export default function SkeletonLoader() {
    return(
        <Grid container spacing ={2}>
            {Array.from({ length: 10}).map((_,i) => (
                <Grid size={{xs:6, sm:4, md:3 }}key={i}>
                    <Skeleton variant = "rectangular" height={220} />
                    <Skeleton/>
                    <Skeleton width="60%" />
                </Grid>
            ))}
        </Grid>  
    )
}