
//  .d8888.  .d8b.  db   d8b   db db   d8b   db d888888b db   dD 
//  88'  YP d8' `8b 88   I8I   88 88   I8I   88   `88'   88 ,8P' 
//  `8bo.   88ooo88 88   I8I   88 88   I8I   88    88    88,8P   
//    `Y8b. 88~~~88 Y8   I8I   88 Y8   I8I   88    88    88`8b   
//  db   8D 88   88 `8b d8'8b d8' `8b d8'8b d8'   .88.   88 `88. 
//  `8888Y' YP   YP  `8b8' `8d8'   `8b8' `8d8'  Y888888P YP   YD  

const config = {
    musicVolume: 0.05, // Default volume level (0 = 0%; 0.5 = 50%; 1 = 100%)
    displayTime: 6000, // Time each background image is displayed (in milliseconds)
    
    showStaffTeam: true, // Show staff team members on loading screen

    Notify: true, // Enable/Disable notifications
    NotifyIcon: '', // https://fontawesome.com/search for icons, example: 'fa-solid fa-circle-info'
    RandomNotify: true, // Show notifications in random order

    images: [
        'assets/loading/bg1.webp',
        'assets/loading/bg2.webp',
        'assets/loading/bg3.webp',
        'assets/loading/bg4.webp'
        // You can add more images here (highly recommended to use 1920x1080 resolution and .webp format for better performance)
    ],

    songs: [
        {
            title: 'DFN',
            artist: 'Inkonnu',
            src: 'assets/music/dfn.mp3',
            img: 'assets/images/split.webp'
        },
        {
            title: 'YOU KNOW ME',
            artist: 'Inkonnu',
            src: 'assets/music/you-know-me.mp3',
            img: 'assets/images/split.webp'
        },
        {
            title: '39z',
            artist: 'Inkonnu', 
            src: 'assets/music/39z.mp3',
            img: 'assets/images/split.webp'
        },
        // You can add more songs here
        // If you add more songs, make sure to also add their images in the assets/images/ folder and assets/music/ folder
    ],

    staff_members: [
        {
            "name":"1_bp",
            "image":"https://cdn.discordapp.com/avatars/365285018484080670/ddc01fab4e819913a2f80f32364639aa.png?size=1024",
            "rank":"Builder/Developer"
        },
        {
            "name":"Simo",
            "image":"https://cdn.discordapp.com/avatars/711236433041555496/b40621be4c7d260d7a9a702fd3071ee1.png?size=1024",
            "rank":"Owner/Developer"
        },
        

        // You can add more members
    ],

    Messages: [
            {
                title: "Discord",
                message: "Welcome to our discord server: https://discord.gg/myEd4zAcTS",
                // icon: '<i class="fa-brands fa-discord"></i>' // Speciální ikona pro tuto zprávu
            },
            {
                title: "Website",
                message: "Welcome to our website: https://red-rp.com",
                //  icon: '<i class="fa-solid fa-globe"></i>'
            },
    ]


};
