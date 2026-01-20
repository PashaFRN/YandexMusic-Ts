export type TArtist = {
    id: string;
    name: string;
    imageUrl: string;
    genre: string | null;
    listeners: number;
    isAFavorite: boolean;
}

export type TTrack = {
    id: string;
    src: string;
    title: string;
    duration: number;
    imageUrl: string;
    lyricks: string | null
} & Pick<TArtist, 'name' | 'isAFavorite' | 'genre'>;

export type tAlbum = {
    id: string;
    title: string;
    releaseDate: string | Date | null
    imageUrl: string;
    tracks: TTrack[];
}

export type TPlaylist = {
    id: string;
    title: string;
    imageUrl: string;
    tracks: TTrack[];
}

export type tPlayerState = {
    isPlaying: boolean | null;
    currentTrack: TTrack | null;
    duration: TTrack['duration'] | null;
    volume: number;
    repeat: boolean;
    isFavorite: TTrack['isAFavorite'] | null;
    nameTrack: TTrack['title'] | null;
    nameArtist: TTrack['name'] | null;
    lyricks: TTrack['lyricks'] | null;
    imageUrl: string;
    src: TTrack['src'] | null;
}