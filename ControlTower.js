import { Link } from "react-router-dom";
import Contact from "./Contact";
import Doctor from "./Doctor";
import ReadersChoice from "./ReadersChoice";
import Vedio from "./Vedio";
import WantedTreatments from "./WantedTreatments";
import Banner from "./Banner";
import TopBar from "./TopBar";
import NavBar from "./NavBar";
import Footer from "./Footer";
import HairFall from "./HairFall";
import FaceSculpting from "./facesculpting";
import LaserHairRemoval from "./laserhair";

// Landing Page
const data = {
    TopBar: {
        text: "FREE CONSULTATIONS",
        number: "call or whatsapp 0311 111 33 55"
    },

    NavBar: {
        icon: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/whatsapp_icon.svg",
        logo: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/logo.svg",
        number: "0311 111 33 55",
        arrow: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/arrow_grey.svg"
    },

    Banner: {
        image: "https://cuteraesthetics.com/wp-content/uploads/2024/07/web-banner-1-1.jpg",
    },

    IntroSection: {
        heading1: "Re-Introduce Yourself!",
        paragraph1: "CUTERA is Pakistan's No.1 aesthetics brand offering advanced solutions for laser hair removal, skin rejuvenation, anti-aging, Face sculpting and body contouring. Our experienced team of Doctors is here to help you find the right treatment to achieve the beautiful, youthful appearance you desire.",
        service: [
            {
                title: "Skin Treatments",
                description: "Get bright, clear and luminous skin with our skin advancements.",
                image: "https://cuteraesthetics.com/wp-content/uploads/2022/10/skin-treatments.jpg",
                arrow: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/arrow.svg",
                text: "Know more",
            },
            {
                title: "Laser Hair Removal",
                description: "The pain-free way to get rid of unwanted hair permanently.",
                image: "https://cuteraesthetics.com/wp-content/uploads/2022/10/laser-hair-removal.jpg",
                arrow: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/arrow.svg",
                text: "Know more",
            },
            {
                title: "Face Sculpting",
                description: "Firm, lift and tighten your face painlessly and non-surgically.",
                image: "https://cuteraesthetics.com/wp-content/uploads/2022/10/face-sculpting.jpg",
                arrow: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/arrow.svg",
                text: "Know more",
            },
            {
                title: "Body Contouring",
                description: "Slim down and tone up with non-surgical body contouring treatments.",
                image: "https://cuteraesthetics.com/wp-content/uploads/2022/10/body-contouring.jpg",
                arrow: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/arrow.svg",
                text: "Know more",
            },
            {
                title: "Hair Fall Treatment",
                description: "Get thicker, bouncier, and glossier hair with our hair fall solution.",
                image: "https://cuteraesthetics.com/wp-content/uploads/2022/10/hair-treatments.jpg",
                arrow: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/arrow.svg",
                text: "Know more",
            },
            {
                title: "Men Special",
                description: "Look and feel your best with our advanced men special treatments.",
                image: " https://cuteraesthetics.com/wp-content/uploads/2022/10/mens-special.jpg",
                arrow: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/arrow.svg",
                text: "Know more",
            },

        ]
    },

    WantedTreatments: {
        heading: "Most Wanted Treatments",
        treatments: [
            {
                image: "https://cuteraesthetics.com/wp-content/uploads/2022/09/prp-list.jpg",
                title: "Platelet Rich Plasma for Scalp"
            },
            {
                image: "https://cuteraesthetics.com/wp-content/uploads/2022/09/HiFU-Facelift-list-2-1.jpg",
                title: "HIFU Facelift"
            },
            {
                image: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Lose-3in-list.jpg",
                title: "Lose 3 Inches Treatment"
            },
            {
                image: "https://cuteraesthetics.com/wp-content/uploads/2022/09/COOLSCULPTING-list.jpg",
                title: "CoolSculpting"
            },
            {
                image: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Face-PRP-list-1.jpg",
                title: "Face PRP"
            },
            {
                image: "https://cuteraesthetics.com/wp-content/uploads/2022/09/PICO-Second-Laser-list.jpg",
                title: "PICO Second Laser"
            },
            {
                image: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Hydra-Facials-list-1.jpg",
                title: "Hydra Facials"
            },
            {
                image: "http://cuteraesthetics.com/wp-content/uploads/2022/09/Full-Body-list-1.jpg",
                title: "Full Body Laser"
            },
        ]
    },

    Contact: {
        img: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/talk.svg",
        talkText: "Talk",
        freeText: "FREE CONSULTATION",
        subText: "to an Expert",
        icon: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/whatsapp.svg",
        number: "0311 111 33 55",
        actionText: "REQUEST A CALL BACK",
        actionLink: "#"
    },


    Vedio: {
        heading: "Customer's #1 Choice",
        review: [
            {
                image1: "https://cuteraesthetics.com/wp-content/uploads/2025/01/anika-thumail.jpg",
                title1: "Dur e Sameen love the amazing result of hydra facial platinum.",
                shadowimg1: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/shadow.svg",
                btn: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/video-btn.svg",
            },
            {
                image1: "https://cuteraesthetics.com/wp-content/uploads/2025/01/Thumnail.jpg8-jan.jpg",
                title1: "Gorgeous Kanwal Khan's First Choice Cutera!",
                shadowimg1: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/shadow.svg",
                btn: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/video-btn.svg",
            },
            {
                image1: "https://cuteraesthetics.com/wp-content/uploads/2024/03/website.jpg",
                title1: "Madiha Iftikhar's Loves Cutera PRP + Biotin",
                shadowimg1: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/shadow.svg",
                btn: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/video-btn.svg",
            },
        ],
        arrowl: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/slide_left_arrow.svg",
        arrowr: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/slide_right_arrow.svg",
    },


    Doctor: {
        heading: "Our Superstars",
        paragraph: "Meet our team of talented and passionate medical professionals. We're excited to share our team's wealth \
        of knowledge and experience with you!",
        DrIntro: [
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2024/04/k.jpg",
                drNmae: "Dr Sadaf Saleem",
                ctg: "Dermatologist"
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2023/09/bushra.jpg",
                drNmae: "Dr. Bushra Jawaid",
                ctg: "Dermatologist"
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2024/08/Image20250911161709.jpg",
                drNmae: "Dr. Mehak",
                ctg: "Dermatologist"
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2025/08/Image20250811171156.jpg",
                drNmae: "Dr. Lubna Sher Rehman",
                ctg: "Treatment Doctor"
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2024/04/k.jpg",
                drNmae: "Dr. Syeda Khunsha Khalid",
                ctg: "Aesthetic Consultant"
            },
        ],
        arrowl: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/slide_left_arrow.svg",
        arrowr: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/slide_right_arrow.svg",
    },

    ReadersChoice: {
        heading: "Readers Choice",
        articles: [
            {
                image: "https://cuteraesthetics.com/wp-content/uploads/2024/09/Screenshot-2024-09-23-131459.png",
                title: "Unleash your inner supermodel: The art of jawline contouring.",
                description: "Hair thinning, excessive shedding, and receding hairlines are more than just cosmetic \
                concerns—they affect confidence and quality of life. Enter Exosome Hair Therapy—a revolutionary, science-backed tr...",
                link: "Continue Reading",
                arrow: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/arrow.svg"
            },
            {
                image: "https://cuteraesthetics.com/wp-content/uploads/2024/07/13-SM836217.jpg",
                title: "The Smooth Move: Laser Hair Removal for Perfect Legs",
                description: "Botox has become one of the most popular anti-aging treatments worldwide, yet it’s also one \
                of the most misunderstood.From frozen faces to addiction fears, misinformation about Botox is everywh...",
                link: "Continue Reading",
                arrow: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/arrow.svg"
            },
            {
                image: "https://cuteraesthetics.com/wp-content/uploads/2024/08/patient-undergoing-microneedling-procedure-scaled.jpg",
                title: "Unlock the Full Potential of Microneedling: Expert Tips for Flawless Skin",
                description: "When it comes to hair removal, the legs have always been a focal point for those seeking \
                smooth, hair-free skin. As a significant and highly visible part of the body, the lower limbs often steal the s...",
                link: "Continue Reading",
                arrow: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/arrow.svg"
            },
            {
                image: "https://cuteraesthetics.com/wp-content/uploads/2024/10/Screenshot-2024-10-30-140256.png",
                title: "Gorgeous hair is the best revenge: Capitalize yourself with PRGF (Growth Factor Rich Plasma )",
                description: "Gone are the days when hair removal was considered just a “women’s thing.” Today, more men \
                are embracing laser hair removal to feel confident, comfortable, and hassle-free in their daily lives. At Cut...",
                link: "Continue Reading",
                arrow: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/arrow.svg"
            },
            {
                image: "https://cuteraesthetics.com/wp-content/uploads/2025/08/9.webp",
                title: "Laser Hair Removal for Men – Breaking the Stereotype",
                description: "Imagine a world where your skin glows like a radiant sunflower, your energy \
                levels soar like a bird in flight, and your body hums like a finely- tuned orchestra. Welcome to the world of glutathione dr...",
                link: "Continue Reading",
                arrow: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/arrow.svg"
            },
            {
                image: "https://cuteraesthetics.com/wp-content/uploads/2025/08/Image20250822153857.jpg",
                title: "Myth-Busting Botox: What’s True and What’s Not?",
                description: "Microneedling has quickly become one of the most sought-after skincare treatments, \
                offering solutions to many skin concerns, including fine lines, wrinkles, acne scars, and pigmentation. This minimall...",
                link: "Continue Reading",
                arrow: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/arrow.svg"
            },
        ]
    },

    ClinicLocation: {
        text: "Why wait? Find a clinic near your location today.",
        icon: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/arrow_left.svg",
        partner: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/brands.jpg"
    },

    Footer: {
        logo: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/footer_logo.svg",
        brand: "Cutera Aesthetics",
        menu: [
            { text: "ABOUT CUTERA AESTHETICS" },
            { text: "TERMS OF SERVICE" },
            { text: "OUR BLOG" },
            { text: "LATE POLICY" },
            { text: "REFUND POLICY" },
            { text: "CANCELLATION POLICY" },
            { text: "PRIVACY POLICY" },
        ],
        socialicons: [
            { icon: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/fb.svg", alt: "FB" },
            { icon: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/youtube.svg", alt: "YT" },
            { icon: "https://cuteraesthetics.com/wp-content/themes/cutera/assets/img/insta.svg", alt: "INS" },
        ]

    },

    // Landing Page


    // Different Pages

    HairFall: {
        heading: "Hair Fall Treatment",
        image: "https://cuteraesthetics.com/wp-content/uploads/2022/10/hair-treatments.jpg",
        text: [
            {
                text: `Hair is a vital part of our appearance, and when it starts to thin
                            or fall out, don’t worry! At CUTERA’s Hair clinic, we have a range
                            of advanced hair fall treatments that can help you get your hair
                            back to its glory. Whether you’re experiencing hair loss or just
                            want to improve your hair’s overall health and strength, our hair
                            fall solution can help.
                            <a href="https://cuteraesthetics.com/treatment/mesotherapy-hair-loss-treatment/"> Mesotherapy for Hair </a>
                            is a popular hair loss treatment for men and women that uses a
                            series of microinjections to improve thinning hair health, while
                            scalp hydra and peels help to remove impurities and dead skin
                            cells for a healthier scalp. Microneedling and
                            <a href="https://cuteraesthetics.com/treatment/prp-for-hair/"> PRP for Hair </a>
                            therapy help to stimulate hair growth, while hair threads can help
                            to add thickness and volume to thinning hair. And the best part is
                            that our hair fall control &amp; regrowth treatments are tailored
                            to your individual needs, so you can be sure you’re getting the
                            most out of your Hair treatment. If you’re looking for best
                            treatment for Hair loss &amp; Hair thinning that can give you
                            healthier, stronger, shinier, and bouncier hair, look no further
                            than CUTERA’s advanced hair loss treatments for Men &amp; Women.
                            So why wait? Transform your hair today.`
            },
            {
                text: `Call 0311 1113355 or <a href="https://api.whatsapp.com/send?phone=923111113355&amp;text=Hi,%20Cutera%20Aesthetics,%20...."> Whatsapp </a>
                        today, and let our Best team of Hair restoration experts help you
                        achieve the beautiful hair you’ve always dreamt of!` }
        ], treatments: [
            {
                src: "https://cuteraesthetics.com/wp-content/uploads/2025/03/exo-list.jpg",
                alt: "Platelet Rich Plasma",
                label: "Exosomes",
            },
            {
                src: "https://cuteraesthetics.com/wp-content/uploads/2022/09/threads-list.jpg",
                alt: "HIFU Facelift",
                label: "Scalp Threads",
            },
            {
                src: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Hair-Threads-list.jpg",
                alt: "Lose 3 Inches Treatment",
                label: "PRP for Hairloss",
            },
            {
                src: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Microneedling-1-list-2.jpg",
                alt: "CoolSculpting",
                label: "Scalp Microneedling",
            },
            {
                src: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Mesotherapy-list.jpg",
                alt: "Face PRP",
                label: "Mesotherapy for Hair",
            },
            {
                src: "https://cuteraesthetics.com/wp-content/uploads/2022/09/scalp-peel-list.jpg",
                alt: "PICO Second Laser",
                label: "Scalp Peel",
            },
            {
                src: "https://cuteraesthetics.com/wp-content/uploads/2022/09/hydra-list.jpg",
                alt: "Hydra Facials",
                label: "Keravive: Scalp HydraFacial",
            }
        ],

    },

    BodyContouring: {
        heading: "Body Contouring",
        image: "https://cuteraesthetics.com/wp-content/uploads/2022/10/body-contouring.jpg",
        text: [
            {
                text: `              We all want to look and feel our best, but sometimes it feels like
              a daunting task. Losing weight and staying in shape can be
              challenging, but with CUTERA’s advanced body contouring
              treatments, it’s easier than ever to achieve the body you’ve
              always wanted. We have an extensive range of treatments to choose
              from, so you can find the perfect solution for your individual
              needs. Our treatments are safe, advanced, and effective. You’ll
              see results fast without having to go through the pain and
              inconvenience of surgery. So if you’re looking for a way to
              finally get rid of those pesky problem areas and want to start
              seeing real results, our team of experts are here to help you
              achieve your fitness goals. It’s time to banish those troublesome
              fat cells and finally get the sleek, toned body you’ve always
              wanted!`},
            {
                text: `              Contact us to learn more about our body contouring treatments and
              book your appointment today!`}
        ],
        treatments: [
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/BODY-RF-list-2.jpg",
                text: "Laser Hair Removal for Men",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/manboobs-list.jpg",
                text: "Cutera CoolGlide",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Lose-3in-list.jpg",
                text: "Laser Hair Removal in Lahore",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/SLIMMING-DRIPS-list.jpg",
                text: "Laser Hair Removal in Karachi",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/stretchmarks-list.jpg",
                text: "Full Body Laser Hair Removal",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Cellulite-list.jpg",
                text: "Bikini Laser Hair Removal",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/LIPOLYTIC-INJECTIONS-list.jpg",
                text: "Underarms Laser Hair Removal",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/SHOCK-WAVE-THERAPY-list.jpg",
                text: "Facial Laser Hair Removal",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/BODY-HIFU-list.jpg",
                text: "Facial Laser Hair Removal",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/ULTRASHAPE-list-1.jpg",
                text: "Facial Laser Hair Removal",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/COOLSCULPTING-list.jpg",
                text: "Facial Laser Hair Removal",
            }
        ]
    },

    FaceSculpting: {
        heading: "Face Sculpting",
        image: "https://cuteraesthetics.com/wp-content/uploads/2022/10/face-sculpting.jpg",
        text: [
            {
                text: ` As we age, our skin loses elasticity and begins to sag. But don’t
                            worry, we’ve got you covered! Our range of advanced face sculpting
                            treatments can help you achieve a firmer, tighter, and more lifted
                            look. From
                            <a href="https://cuteraesthetics.com/treatment/botox-2/"> Botox </a>
                            and HIFU to fillers and
                            <a href="https://cuteraesthetics.com/treatment/thread-lift-2/"> thread lifts </a>
                            , we have a treatment to suit every need. Our treatments are
                            tailored to deliver the best results, so you can achieve a
                            youthful, sculpted look that you love.
                            <br />
                            We believe the best foundation you can wear is healthy, glowing
                            skin. CUTERA can help you get there. We have treatments for
                            <a href="https://cuteraesthetics.com/the-radiofrequency-skin-tightening-treatment-and-who-should-get-it-and-when/"> skin tightening </a>
                            , wrinkle reduction, sagging skin, fine lines, and other skin
                            aging problems. We offer industry-leading, results-driven
                            treatments and professional dermatologists who can help you
                            achieve your skin goals.
                            <br />
                            Our experienced team will work with you to find the best treatment
                            to achieve your desired results. So if you’re ready to turn back
                            the clock and say goodbye to sagging skin, book your appointment
                            today!`,
            },
            {
                text: `Call 0311 1113355 or <a href="https://api.whatsapp.com/send?phone=923111113355&amp;text=Hi,%20Cutera%20Aesthetics,%20...." target="_blank" rel="noopener noreferrer" > Whatsapp </a> today, and let our Best team of Hair restoration experts help you achieve the beautiful hair you’ve always dreamt of!`
            }
        ],



        treatments: [
            {
                src: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Jawline-list.jpg",
                alt: "Platelet Rich Plasma",
                label: "Jawline Contouring",
            },
            {
                src: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Double-Chin-list-1.jpg",
                alt: "HIFU Facelift",
                label: "Double Chin Reduction",
            },
            {
                src: "https://cuteraesthetics.com/wp-content/uploads/2022/09/fillers-fillers-1.jpg",
                alt: "Lose 3 Inches Treatment",
                label: "Fillers",
            },
            {
                src: "https://cuteraesthetics.com/wp-content/uploads/2022/09/botox-list-1.jpg",
                alt: "CoolSculpting",
                label: "Botox",
            },
            {
                src: "https://cuteraesthetics.com/wp-content/uploads/2022/09/threadlift-list.jpg",
                alt: "Face PRP",
                label: "Thread Lift",
            },
            {
                src: "https://cuteraesthetics.com/wp-content/uploads/2022/09/HiFU-Facelift-list-2-1.jpg",
                alt: "PICO Second Laser",
                label: "HIFU Facelift",
            },
        ]

    },

    MenSpecial: {
        heading: "Men Special",
        image: " https://cuteraesthetics.com/wp-content/uploads/2022/10/mens-special.jpg",
        text: [
            {
                text: ` At CUTERA, we believe that men need special care, too. That’s why
                we offer a range of advanced treatments specifically designed for
                men’s unique needs. From laser hair removal and hair loss
                solutions to body contouring and acne and scar treatment, we have
                everything you need to look and feel your best. Our treatments are
                safe and effective, and our team of experts is here to help you
                choose the right one for you. So don’t wait any longer—contact us
                today to schedule your free consultation!`}
        ],
        treatment: [
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Diamond-Glow-Facial-list.jpg",
                text: "Diamond Glow Facial For Men",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Hydrafacial-list-2.jpg",
                text: "Hydrafacial for Men",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Hair-Threads-list.jpg",
                text: "Hair Threads",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/prp-list.jpg",
                text: "Platelet Rich Plasma for Scalp",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Acne-Scars-list.jpg",
                text: "Acne and Acne Scars",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Double-Chin-list-1-1.jpg",
                text: "Double Chin Reduction",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/manboobs-list-1.jpg",
                text: "Man Boobs Reduction",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Lose-3in-list-1.jpg",
                text: "Lose Upto 5 Inches Waist",
            },
        ]
    },

    SkinTreatments: {
        heading: "Skin Treatments",
        img: "https://cuteraesthetics.com/wp-content/uploads/2022/10/skin-treatments-1.jpg",
        text: [
            {
                text: `We believe the best foundation you can wear is healthy, glowing
              skin. CUTERA can help you get there. We have treatments for skin
              tightening, wrinkle reduction, pigmentation issues, acne scarring,
              and other skin problems. We offer industry-leading, results-driven
              treatments and professional dermatologists who can help you
              achieve your skin goals.
              <br />
              Botox and filler treatments can help you look years younger by
              smoothing out fine lines and volumizing facial hollows. HIFU and
              Radiofrequency treatments aid skin tightening, reduce fine lines,
              and tone your skin. Microneedling can help reduce acne marks.
              Picosecond laser treats fairness and pigmentary issues. And our
              facials and peels are known for instant skin rejuvenation and
              enhancement. Our premium skin treatments are FDA-approved,
              advanced, and designed to improve the look and feel of your skin
              so that you can feel radiant and confident.
              <br />
              Unsure where to go from here? Browse our common concerns pages to
              read about how we could help. If you’re looking for a way to get
              younger, scar-free, smooth, and brighter skin CUTERA might be the
              solution you’re looking for. Call today at 0311-1113355 and
              contact CUTERA. Your first consultation is free!
              `}
        ],

        treatments: [
            {
                src: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Face-PRP-list.jpg",
                alt: "Platelet Rich Plasma",
                label: "Laser Hair Removal for Men",
            },
            {
                src: "https://cuteraesthetics.com/wp-content/uploads/2022/09/HiFU-Facelift-list.jpg",
                alt: "HIFU Facelift",
                label: "Cutera CoolGlide",
            },
            {
                src: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Vampire-Facial-list.jpg",
                alt: "Lose 3 Inches Treatment",
                label: "Laser Hair Removal in Lahore",
            },
            {
                src: "https://cuteraesthetics.com/wp-content/uploads/2022/09/BBGlow-list.jpg",
                alt: "CoolSculpting",
                label: "Laser Hair Removal in Karachi",
            },
            {
                src: "https://cuteraesthetics.com/wp-content/uploads/2022/09/fillers-fillers.jpg",
                alt: "Face PRP",
                label: "Full Body Laser Hair Removal",
            },
        ]
    },

    LaserHairRemoval: {
        heading: "Laser Hair Removal",
        img: "https://cuteraesthetics.com/wp-content/uploads/2022/10/laser-hair-removal.jpg",
        text: [
            {
                text: `Unwanted hair can be problematic for men and women of all ages.
              Laser hair removal is an advanced and fast remedy for permanent
              hair reduction so you can look and feel the best at all times. It
              eliminates the need for continuous shaving & waxing that leaves
              skin irritated resulting in bumps, allergies, and dark skin. Laser
              Hair removal is a permanent solution that frees you from razors,
              waxing, and creams to eliminate unwanted hair on your face or any
              area of your body, leaving behind smooth, hair-free skin forever.
              <br />
              CUTERA’s 4-wavelength laser hair removal technology is the most
              advanced, Safe, and affordable on the market. CUTERA’s CoolGlide
              is Pakistan’s first 4-wavelength laser hair removal technology. It
              is effective and safe enough to be used on any part of the body
              and is suitable for every skin type, ensuring maximum results in
              minimum sessions. Our laser has a unique and amazing dynamic
              continuous cooling system that helps to calm and soothe the skin.
              100% pain-free and heat-free with zero downtime.
`
            },
            {
                text: `Call today at <strong>0311-1113355</strong> and contact CUTERA.
              Your first consultation is free!`
            }
        ],
        treatment: [
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/10/men-laser-2-list.jpg",
                text: "Laser Hair Removal for Men",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Titanium-1-copy-list-1.jpg",
                text: "Cutera CoolGlide",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Laser-Lahore-list.jpg",
                text: "Laser Hair Removal in Lahore",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Laser-Karachi-list.jpg",
                text: "Laser Hair Removal in Karachi",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Full-Body-list-1.jpg",
                text: "Full Body Laser Hair Removal",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Bikini-Area-list.jpg",
                text: "Bikini Laser Hair Removal",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Under-arms-list.jpg",
                text: "Underarms Laser Hair Removal",
            },
            {
                img: "https://cuteraesthetics.com/wp-content/uploads/2022/09/Facial-Laser-list.jpg",
                text: "Facial Laser Hair Removal",
            },
        ]
    }

}

// Different Pages

export default data;
