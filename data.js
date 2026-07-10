// ============================================================
// بيانات الفيديوهات — عدّل أو أضف عناصر هنا لإضافة فيديوهاتك
// كل فيديو يحتاج:
//   title    : عنوان الفيديو
//   desc     : وصف قصير
//   duration : المدة (نص فقط، للعرض)
//   views    : عدد المشاهدات (نص، للعرض)
//   tag      : التصنيف — لازم يكون واحد من: "أكشن" / "رومانسي" / "كوميدي" / "Edits" / "AMV"
//   video    : مسار ملف الفيديو داخل فولدر videos/
//   image    : مسار صورة الغلاف داخل فولدر images/ (لو مش موجودة هيظهر مكانها placeholder تلقائي)
// ============================================================

const videos = [

            // Solo Leveling

  { title: "Solo Leveling  1",      desc: "Solo Leveling       الحلقه الاوله مترجمه",               duration: "05:08", views: "2.4K", tag: "Solo Leveling",     video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783675123/solo_leveling_1_a6x9mu.mp4", image: "images/Solo Leveling   1.png" },
  { title: "Solo Leveling  2",      desc: "Solo Leveling       الحلقه الثانيه مترجمه",             duration: "05:08", views: "2.4K", tag: "Solo Leveling",     video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783675105/solo_leveling_2_grakqu.mp4", image: "images/Solo Leveling   2.png" },
  { title: "Solo Leveling  3",      desc: "Solo Leveling       الحلقه الثالثه مترجمه",             duration: "05:08", views: "2.4K", tag: "Solo Leveling",     video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783675092/solo_leveling_3_mhn4tf.mp4", image: "images/Solo Leveling   3.png" },
  { title: "Solo Leveling  4",      desc: "Solo Leveling       الحلقه الرابعه مترجمه",             duration: "05:08", views: "2.4K", tag: "Solo Leveling",     video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783675093/solo_leveling_4_ilaifp.mp4", image: "images/Solo Leveling   4.png" },
  { title: "Solo Leveling  5",      desc: "Solo Leveling       الحلقه الخامسه مترجمه",             duration: "05:08", views: "2.4K", tag: "Solo Leveling",     video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783675138/solo_leveling_5_rqnymy.mp4", image: "images/Solo Leveling   5.png" },
  { title: "Solo Leveling  6",      desc: "Solo Leveling       الحلقه السادسه مترجمه",             duration: "05:08", views: "2.4K", tag: "Solo Leveling",     video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783675137/solo_leveling_6_w29oju.mp4", image: "images/Solo Leveling   6.png" },
  { title: "Solo Leveling  7",      desc: "Solo Leveling       الحلقه السابعه مترجمه",             duration: "05:08", views: "2.4K", tag: "Solo Leveling",     video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783675122/solo_leveling_7_chqpg5.mp4", image: "images/Solo Leveling   7.png" },



            //  Jujutsu Kaisen

  { title: "Jujutsu Kaisen",      desc: "Jujutsu Kaisen        الحلفه الاوله مترجمه",            duration: "01:55", views: "760",  tag: "Jujutsu Kaisen",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783675065/Jujutsu_Kaisen_1_gezq23.mp4", image: "images/Jujutsu Kaisen   1.png" },
  { title: "Jujutsu Kaisen",      desc: "Jujutsu Kaisen        الحلفه الثانيه مترجمه",            duration: "01:55", views: "760",  tag: "Jujutsu Kaisen",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783674656/Jujutsu_Kaisen_2_oemsaw.mp4", image: "images/Jujutsu Kaisen   2.png" },
  { title: "Jujutsu Kaisen",      desc: "Jujutsu Kaisen        الحلفه الثالثه مترجمه",            duration: "01:55", views: "760",  tag: "Jujutsu Kaisen",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783675073/Jujutsu_Kaisen_3_cvrya1.mp4", image: "images/Jujutsu Kaisen   3.png" },
  { title: "Jujutsu Kaisen",      desc: "Jujutsu Kaisen        الحلفه الرابعه مترجمه",            duration: "01:55", views: "760",  tag: "Jujutsu Kaisen",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783675060/jujutsu_kaisen_4_bfvesc.mp4", image: "images/Jujutsu Kaisen   4.jpg" },
  { title: "Jujutsu Kaisen",      desc: "Jujutsu Kaisen        الحلفه الخامسه مترجمه",            duration: "01:55", views: "760",  tag: "Jujutsu Kaisen",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783675066/Jujutsu_Kaisen_5_cl5bhy.mp4", image: "images/Jujutsu Kaisen   5.jpg" },
  { title: "Jujutsu Kaisen",      desc: "Jujutsu Kaisen        الحلفه السادسه مترجمه",            duration: "01:55", views: "760",  tag: "Jujutsu Kaisen",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783674669/Jujutsu_Kaisen_6_vtnvtr.mp4", image: "images/Jujutsu Kaisen   6.jpg" },
  { title: "Jujutsu Kaisen",      desc: "Jujutsu Kaisen        الحلفه السابعه مترجمه",            duration: "01:55", views: "760",  tag: "Jujutsu Kaisen",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783674759/Jujutsu_Kaisen_7_c8jx7n.mp4", image: "images/Jujutsu Kaisen   7.jpg" },
  

            // Hunter_X_Hunter

  { title: "Hunter_X_Hunter",      desc: "Hunter_X_Hunter        الحلفه الاوله مترجمه",            duration: "01:55", views: "760",  tag: "Hunter_X_Hunter",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783674586/hunter_x_hunter_1_rgtzkw.mp4", image: "images/hunter x hunter 1.jpg" },
  { title: "Hunter_X_Hunter",      desc: "Hunter_X_Hunter        الحلفه الثانيه مترجمه",            duration: "01:55", views: "760",  tag: "Hunter_X_Hunter",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783674610/Hunter_X_Hunter_2_ow7l2w.mp4", image: "images/hunter x hunter 2.jpg" },
  { title: "Hunter_X_Hunter",      desc: "Hunter_X_Hunter        الحلفه الثالثه مترجمه",            duration: "01:55", views: "760",  tag: "Hunter_X_Hunter",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783674546/Hunter_X_Hunter_3_i1kdur.mp4", image: "images/hunter x hunter 3.jpg" },
  { title: "Hunter_X_Hunter",      desc: "Hunter_X_Hunter        الحلفه الرابعه مترجمه",            duration: "01:55", views: "760",  tag: "Hunter_X_Hunter",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783675023/Hunter_X_Hunter_4_ipwpoz.mp4", image: "images/hunter x hunter 4.jpg" },
  { title: "Hunter_X_Hunter",      desc: "Hunter_X_Hunter        الحلفه الخامسه مترجمه",            duration: "01:55", views: "760",  tag: "Hunter_X_Hunter",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783674664/Hunter_X_Hunter_5_kaezym.mp4", image: "images/hunter x hunter 5.jpg" },
  { title: "Hunter_X_Hunter",      desc: "Hunter_X_Hunter        الحلفه السادسه مترجمه",            duration: "01:55", views: "760",  tag: "Hunter_X_Hunter",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783674707/Hunter_X_Hunter_6_ijrngk.mp4", image: "images/hunter x hunter 6.jpg" },
  { title: "Hunter_X_Hunter",      desc: "Hunter_X_Hunter        الحلفه السابعه مترجمه",            duration: "01:55", views: "760",  tag: "Hunter_X_Hunter",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783675087/Hunter_X_Hunter_7_ronzzd.mp4", image: "images/hunter x hunter 7.jpg" },


           // One Piece

  { title: "One Piece",      desc: "One Piece        المقدمه  مترجمه",            duration: "01:55", views: "760",  tag: "One Piece",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783674794/one_piece_0_e7mzu1.mp4", image: "images/ون بيس 1.jpg" },        
  { title: "One Piece",      desc: "One Piece        الحلفه الاوله مترجمه",            duration: "01:55", views: "760",  tag: "One Piece",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783674866/one_piece_1_m453me.mp4", image: "images/ون بيس 1.jpg" },
  { title: "One Piece",      desc: "One Piece        الحلفه الثانيه مترجمه",            duration: "01:55", views: "760",  tag: "One Piece",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783675122/one_piece_2_ekvsnq.mp4", image: "images/ون بيس 2.jpg" },
  { title: "One Piece",      desc: "One Piece        الحلفه الثالثه مترجمه",            duration: "01:55", views: "760",  tag: "One Piece",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783674870/one_piece_3_iopesj.mp4", image: "images/ون بيس 3.jpg" },
  { title: "One Piece",      desc: "One Piece        الحلفه الرابعه مترجمه",            duration: "01:55", views: "760",  tag: "One Piece",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783674869/one_piece_4_zgcbvc.mp4", image: "images/ون بيس 4.jpg" },
  { title: "One Piece",      desc: "One Piece        الحلفه الخامسه مترجمه",            duration: "01:55", views: "760",  tag: "One Piece",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783675076/one_piece_5_m2yngk.mp4", image: "images/ون بيس 5.jpg" },
  { title: "One Piece",      desc: "One Piece        الحلفه السادسه مترجمه",            duration: "01:55", views: "760",  tag: "One Piece",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783675086/one_piece_6_sep6o6.mp4", image: "images/ون بيس 6.jpg" },
  { title: "One Piece",      desc: "One Piece        الحلفه السابعه مترجمه",            duration: "01:55", views: "760",  tag: "One Piece",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783674981/one_piece_7_ozzjt6.mp4", image: "images/ون بيس 7.jpg" },


          // narotu 

   { title: "narotu",      desc: "narotu         الحلفه الاوله مترجمه",            duration: "01:55", views: "760",  tag: "narotu ",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783674702/naruto_1_dev0of.mp4", image: "images/Naruto Uzumaki 1.jpg" },
  { title: "narotu ",      desc: "narotu         الحلفه الثانيه مترجمه",            duration: "01:55", views: "760",  tag: "narotu ",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783674751/naruto_2_sbdpue.mp4", image: "images/Naruto Uzumaki 2.jpg" },
  { title: "narotu ",      desc: "narotu         الحلفه الثالثه مترجمه",            duration: "01:55", views: "760",  tag: "narotu ",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783675137/naruto_3_erdqxa.mp4", image: "images/Naruto Uzumaki 3.jpg" },
  { title: "narotu ",      desc: "narotu         الحلفه الرابعه مترجمه",            duration: "01:55", views: "760",  tag: "narotu ",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783674732/naruto_4_kxmcu9.mp4", image: "images/Naruto Uzumaki 4.jpg" },
  { title: "narotu ",      desc: "narotu         الحلفه الخامسه مترجمه",            duration: "01:55", views: "760",  tag: "narotu ",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783674756/naruto_5_nkge3a.mp4", image: "images/Naruto Uzumaki 5.jpg" },
  { title: "narotu ",      desc: "narotu         الحلفه السادسه مترجمه",            duration: "01:55", views: "760",  tag: "narotu ",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783674791/naruto_6_igsi20.mp4", image: "images/Naruto Uzumaki 6.jpg" },
  { title: "narotu ",      desc: "narotu         الحلفه السابعه مترجمه",            duration: "01:55", views: "760",  tag: "narotu ",  video: "https://res.cloudinary.com/n0szdkjz/video/upload/v1783674780/naruto_7_plp0uf.mp4", image: "images/Naruto Uzumaki 2.jpg" },







];
