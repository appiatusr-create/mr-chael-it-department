(function(){
 const root=document.querySelector('.gd-cloud-section');
 if(!root)return;
 const track=root.querySelector('.gd-gallery-track');
 const cards=[...root.querySelectorAll('.gd-service-card')];
 const title=root.querySelector('#gdSelectedTitle');
 const number=root.querySelector('#gdSelectedNumber');
 const desc=root.querySelector('#gdSelectedDescription');
 const detailCategory=root.querySelector('#gdDetailCategory');
 const detailTitle=root.querySelector('#gdDetailTitle');
 const detailIntro=root.querySelector('#gdDetailIntro');
 const detailBody=root.querySelector('#gdDetailBody');
 const detailPoints=root.querySelector('#gdDetailPoints');
 const detailNote=root.querySelector('#gdDetailNote');
 const prev=root.querySelector('.gd-gallery-prev');
 const next=root.querySelector('.gd-gallery-next');
 if(!track||!cards.length)return;
 let active=Math.max(0,cards.findIndex(c=>c.classList.contains('is-active')));
 let position=active;
 let targetPosition=active;
 let lastFrame=0;
 let lastDetailIndex=active;
 let animationFrame=null;
 const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const motionSpeed=0.105; // cards per second: slow, continuous conveyor-like glide
 const descriptions=[
  "Support with registration preparation and biometric application processes, subject to the relevant examination authority's requirements.",
  "Production and editing of polished video content for events, brands, organisations and digital platforms.",
  "Audio recording, editing and finishing support for clear, professional sound.",
  "Music production guidance and assistance preparing releases for supported streaming and distribution platforms.",
  "Professional print production for business, educational, promotional and personal materials.",
  "Creative visual design for campaigns, brands, publications and digital communication.",
  "Custom embroidery printing for branded clothing, uniforms and promotional apparel.",
  "Custom T-shirt printing for events, teams, organisations and personal projects.",
  "Direct-to-film printing support for vibrant designs on suitable apparel and materials.",
  "Book printing and binding for reports, learning materials, publications and other documents.",
  "Large-format print production for displays, signage, promotional graphics and events.",
  "Design of clear, attractive banners and posters for campaigns, announcements and events.",
  "Logo development and coordinated visual identity materials for organisations and businesses.",
  "Invitation design for weddings, celebrations, official events and special occasions.",
  "Digital illustration and painting for creative, editorial and promotional use.",
  "Scanning paper documents into digital files for easier storage and sharing.",
  "Setup and management assistance for professional email accounts.",
  "Configuration support for eligible institutional email accounts and domains.",
  "Assistance with professional email organisation, monitoring and routine support.",
  "Organisational domain email solutions, including eligible .edu.gh and .gov.gh services, subject to official approval requirements."
 ];
 const serviceDetails=[
  {category:"REGISTRATION",intro:"Practical support to help applicants prepare for the NOV/DEC biometrics registration process.",body:"We help applicants understand the registration steps and organise the information needed before proceeding through the relevant official registration channel. The aim is to make the preparation process clearer and reduce avoidable errors when entering personal and examination details.",points:["Guidance on the information and documents to prepare before starting.","Assistance navigating the applicable registration steps and online forms.","A careful review of entered details for completeness before submission."],note:"Registration eligibility, official fees, deadlines, biometric capture and final acceptance are controlled by the relevant examination authority. We do not guarantee registration approval."},
  {category:"MOTION STUDIO",intro:"Video content shaped to tell a clear story and hold the attention of its intended audience.",body:"We support the editing and production of video material for businesses, institutions, events, social platforms and personal projects. Work can be planned around the footage you provide, the message you want to communicate and the platform where the finished video will be used.",points:["Editing and arranging supplied footage into a coherent sequence.","Titles, captions, transitions, visual enhancements and suitable audio placement.","Export preparation for the intended online, presentation or event format."],note:"The final scope depends on the footage, duration, editing requirements and delivery format agreed before work begins."},
  {category:"SOUND LAB",intro:"Clear, balanced audio for spoken content, promotional material and creative projects.",body:"Audio production and editing support helps improve the clarity, structure and presentation of recorded sound. We can discuss the source recording, the intended audience and the final use before recommending an appropriate editing approach.",points:["Trimming, arranging and cleaning up supplied audio recordings.","Voice, narration and audio-level adjustments where technically suitable.","Preparing finished audio files for the agreed use and format."],note:"Recording quality depends on the source material and recording environment. Extensive restoration or studio recording may require a separate scope."},
  {category:"MUSIC RELEASE",intro:"Creative production support and practical preparation for music distribution.",body:"We assist artists and creators with organising music projects and preparing release materials for supported digital distribution services. This can include guidance on the files and information commonly requested during a release submission.",points:["Guidance on preparing final audio files and release artwork.","Organising track titles, artist details and other release information.","Assistance understanding submission steps on supported distribution platforms."],note:"Streaming-platform acceptance, release dates, royalties, rights clearance and distribution availability are controlled by the relevant platforms and rights holders."},
  {category:"PRINT STUDIO",intro:"Printed materials prepared to communicate clearly for business, education, events and personal use.",body:"Our general printing press service supports a range of everyday print needs. We discuss the document or artwork, quantity, dimensions, paper or material preference and intended use so the print job can be scoped appropriately.",points:["Printing of documents, business materials and promotional items.","Basic layout and print-file preparation where required.","Discussion of suitable sizes, paper or finishing options for the job."],note:"Print availability, quantities, production time and final cost depend on the specifications and materials confirmed for each order."},
  {category:"CREATIVE DIRECTION",intro:"Purposeful visual design that makes information, brands and campaigns easier to recognise.",body:"Professional graphic design turns a message or idea into a clear visual composition. We create artwork with attention to hierarchy, colour, typography, imagery and the requirements of the platform or print format where it will appear.",points:["Promotional graphics, social media artwork and campaign visuals.","Layouts for business, educational, institutional and event communication.","Design adaptation and export for agreed digital or print dimensions."],note:"The design brief, content, number of concepts, revision scope and final file formats are agreed before the project begins."},
  {category:"THREAD & STITCH",intro:"Custom embroidered branding for apparel, uniforms and selected fabric items.",body:"Embroidery printing applies a stitched design to suitable garments or fabric products. We can discuss the artwork, garment type, placement and approximate design size to determine whether embroidery is suitable for the intended result.",points:["Reviewing logos or artwork for embroidery suitability.","Discussing placement, garment type, colours and stitch-size considerations.","Preparing the approved design for the agreed embroidery job."],note:"Results depend on fabric, artwork detail, garment availability and production requirements. Some fine details may need simplifying."},
  {category:"APPAREL GRAPHICS",intro:"Custom T-shirt graphics for teams, events, organisations and personal projects.",body:"T-shirt printing helps turn a design, message or identity into wearable apparel. We discuss the garment, print location, artwork, colours and intended quantity before confirming a suitable production approach.",points:["Artwork preparation for the selected T-shirt and print area.","Discussion of garment colour, sizes, placement and print requirements.","Production coordination for approved designs and quantities."],note:"Garment availability, print method, minimum quantities and pricing depend on the confirmed order specifications."},
  {category:"DIRECT-TO-FILM",intro:"Vibrant DTF transfer designs for suitable apparel and fabric applications.",body:"Direct-to-film printing is a transfer-based method used to apply colourful artwork to compatible garments. We can help prepare the artwork and discuss garment suitability, placement and production requirements.",points:["Preparing artwork for the required transfer dimensions.","Checking design clarity, colour and placement before production.","Discussing suitable garments and application requirements."],note:"Durability and finish depend on transfer quality, garment material and correct application and care instructions."},
  {category:"PUBLISHING",intro:"Printed and bound books and documents for learning, business and publication.",body:"Book printing and binding support is suitable for reports, manuals, learning materials, booklets and other multi-page documents. We review the page count, size, colour requirements and intended finish to plan the job.",points:["Checking document layout, page order and print readiness.","Discussing paper, cover, size and binding options.","Preparing print copies according to the agreed specifications."],note:"Final production options and costs depend on page count, quantity, paper, colour and binding method."},
  {category:"WIDE-FORMAT",intro:"Large-format graphics designed to be seen clearly across bigger display spaces.",body:"Large-format printing is used for signage, displays, promotional graphics and event materials. We help establish the required dimensions, viewing distance, artwork and intended display environment.",points:["Preparing artwork to the agreed large-format dimensions.","Reviewing image quality, text legibility and layout at display size.","Discussing suitable print materials and finishing options."],note:"Material, weather suitability, installation and finishing requirements must be confirmed for each project."},
  {category:"CAMPAIGN VISUALS",intro:"Attention-grabbing banners and posters for announcements, promotions and events.",body:"Banner and poster design combines a strong headline, supporting information and relevant visuals in a layout that can be understood quickly. Designs are prepared around the message, audience, size and placement.",points:["Designing promotional, event, announcement and information layouts.","Organising headlines, dates, contact details and supporting content.","Preparing digital previews and print-ready artwork in agreed dimensions."],note:"Please provide accurate wording, dates, logos and contact details for inclusion in the design."},
  {category:"BRAND IDENTITY",intro:"A recognisable visual identity that gives a business or organisation a consistent look.",body:"Logo and corporate identity design helps establish how an organisation presents itself across different communication materials. The process starts with understanding the organisation, its audience and the qualities the identity should communicate.",points:["Logo concepts and refinements based on an agreed brief.","Colour and typography direction for consistent brand presentation.","Exporting approved logo artwork in agreed formats for digital and print use."],note:"Trademark searches, legal registration and ownership clearance are separate matters and are not implied by design delivery."},
  {category:"INVITATIONS",intro:"Personalised invitation designs for celebrations, ceremonies and official occasions.",body:"Invitation card design presents event information in an attractive, organised format. We can work with your preferred theme, wording, colours, photographs and event details to create a design suitable for digital sharing or printing.",points:["Designing invitations for weddings, birthdays, funerals and other events.","Arranging names, dates, venues, dress codes and RSVP information.","Preparing a digital version or print-ready file in the agreed size."],note:"The customer should verify all names, dates, venues and other event details before final approval."},
  {category:"ILLUSTRATION",intro:"Original digital artwork and visual interpretation for creative communication.",body:"Digital painting and illustration can help communicate an idea in a more expressive or distinctive way. We discuss the subject, style reference, intended use and required dimensions before planning the artwork.",points:["Custom illustrations based on an agreed creative brief.","Digital artwork for editorial, promotional or personal projects.","Exporting approved artwork in suitable digital formats."],note:"Complexity, likeness requirements, usage rights and revision expectations should be agreed before work starts."},
  {category:"DIGITAL ARCHIVE",intro:"Convert paper-based records into organised digital files that are easier to store and share.",body:"Document scanning helps create digital copies of paper documents for electronic access and record keeping. We can discuss document volume, page sizes, scan quality and preferred file organisation.",points:["Scanning suitable paper documents into digital files.","Preparing files in agreed formats such as PDF or image files.","Organising scanned documents into a clear naming or folder structure where requested."],note:"Customers should ensure they have authority to provide documents for scanning. Confidential records should be handled using an agreed privacy process."},
  {category:"EMAIL SETUP",intro:"Set up and organise professional email accounts for individuals and organisations.",body:"Email account setup and management assistance helps users establish a professional communication channel and understand its basic settings. The exact setup depends on the email provider, domain and account access available.",points:["Guidance through account creation or configuration steps.","Setting up supported devices and mail applications.","Basic organisation of signatures, folders and account preferences."],note:"Account ownership, recovery information and passwords remain under the customer's control. Never share passwords or one-time security codes."},
  {category:"INSTITUTIONAL EMAIL",intro:"Configuration support for eligible institutional email accounts and domain-based communication.",body:"We assist institutions with understanding the setup requirements for professional email accounts linked to an approved institutional domain. Requirements vary by domain type, provider and the institution's authorisation.",points:["Reviewing domain and account configuration requirements.","Guidance on mailbox setup and supported email-client configuration.","Basic checks of sending, receiving and account access after setup."],note:"Institutional domain use and any .edu.gh or .gov.gh service are subject to official eligibility, documentation and approval requirements."},
  {category:"EMAIL SUPPORT",intro:"Practical assistance to keep professional email accounts organised and working reliably.",body:"Professional email monitoring and support focuses on routine account assistance and troubleshooting. We can help investigate common access, configuration and mailbox-organisation issues within the permissions granted by the account owner.",points:["Help with common sign-in, setup and mail-delivery configuration issues.","Guidance on inbox organisation, filters and professional signatures.","Basic troubleshooting and support for supported email applications."],note:"We do not request or retain customer passwords or bypass account security. Account recovery must follow the provider's official process."},
  {category:"DOMAIN EMAIL",intro:"Professional email solutions for organisations using their own domain names.",body:"Domain email solutions help an organisation use email addresses associated with its domain. We can discuss the domain, intended mailbox structure, provider requirements and the institution's eligibility before outlining a configuration approach.",points:["Guidance on domain-based email structure and mailbox requirements.","Assistance understanding DNS and mail-configuration steps where authorised.","Setup guidance for eligible organisational email services."],note:"Services involving .edu.gh and .gov.gh domains are subject to official eligibility and approval. Domain ownership and administrative authorisation must be established."}
 ];
 function wrappedDelta(index,center){
   let d=index-center;
   const n=cards.length;
   while(d>n/2)d-=n;
   while(d< -n/2)d+=n;
   return d;
 }
 function layout(){
   const width=window.innerWidth;
   const mobile=width<=650;
   const tablet=width<=900;
   const radius=mobile?520:(tablet?700:900);
   const angleStep=mobile?15.5:(tablet?13.5:12.5);
   const depthFactor=mobile?.78:.76;
   const maxVisible=mobile?3:4;
   cards.forEach((card,i)=>{
     const d=wrappedDelta(i,position),a=Math.abs(d);
     const theta=d*angleStep*Math.PI/180;
     const x=Math.sin(theta)*radius;
     const z=-(1-Math.cos(theta))*radius*depthFactor;
     const rotateY=-d*angleStep;
     const scale=Math.max(mobile?.69:.76,1-a*(mobile?.075:.055));
     const y=a*(mobile?5:7);
     const opacity=a<=maxVisible?1:(a<maxVisible+1?Math.max(.12,1-(a-maxVisible)*.88):0);
     const transform=`translate(-50%,-50%) translate3d(${x}px,${y}px,${z}px) rotateY(${rotateY}deg) scale(${scale})`;
     card.style.transform=transform;
     card.style.opacity=String(opacity);
     card.style.filter='none';
     card.style.zIndex=String(300-Math.round(a*30));
     card.style.pointerEvents=a<=maxVisible+1?'auto':'none';
     card.setAttribute('aria-hidden',a>maxVisible+1?'true':'false');
     card.tabIndex=a<=maxVisible+1?0:-1;
     card.classList.toggle('is-active',Math.round(position)%cards.length===i);
     card.setAttribute('aria-selected',String(Math.round(position)%cards.length===i));
   });
 }
 function updateDetails(index){
   active=(index+cards.length)%cards.length;
   const selectedCard=cards[active];
   if(title)title.textContent=selectedCard.querySelector('strong')?.textContent||'';
   if(desc)desc.textContent=descriptions[active]||'';
   if(number)number.textContent='';
   const detail=serviceDetails[active]||serviceDetails[0];
   if(detailCategory)detailCategory.textContent=detail.category;
   if(detailTitle)detailTitle.textContent=selectedCard.querySelector('strong')?.textContent||'';
   if(detailIntro)detailIntro.textContent=detail.intro;
   if(detailBody)detailBody.textContent=detail.body;
   const musicStreamingVisual=root.querySelector("#gdMusicStreamingVisual");
   if(musicStreamingVisual)musicStreamingVisual.hidden=(active!==3);
   if(detailNote)detailNote.textContent=detail.note;
   if(detailPoints){
     detailPoints.replaceChildren();
     detail.points.forEach(point=>{
       const li=document.createElement('li');
       li.textContent=point;
       detailPoints.appendChild(li);
     });
   }
 }
 function goTo(index){
   const n=cards.length;
   let destination=((index%n)+n)%n;
   let delta=destination-(position%n);
   if(delta>n/2)delta-=n;
   if(delta< -n/2)delta+=n;
   targetPosition=position+delta;
 }
 function animate(timestamp){
   if(!lastFrame)lastFrame=timestamp;
   const dt=Math.min((timestamp-lastFrame)/1000,.05);
   lastFrame=timestamp;
   if(!document.hidden&&!reducedMotion){
     // Keep the gallery gliding continuously, like a slow-moving carousel.
     const difference=targetPosition-position;
     if(Math.abs(difference)<.001){
       position+=motionSpeed*dt;
       targetPosition=position;
     }else{
       const glide=Math.min(1,dt*2.8);
       position+=difference*glide;
       if(Math.abs(difference)<.0008)position=targetPosition;
     }
     layout();
     const centerIndex=((Math.round(position)%cards.length)+cards.length)%cards.length;
     if(centerIndex!==lastDetailIndex){
       lastDetailIndex=centerIndex;
       updateDetails(centerIndex);
     }
   }
   animationFrame=window.requestAnimationFrame(animate);
 }
 function pause(){if(animationFrame){cancelAnimationFrame(animationFrame);animationFrame=null;}lastFrame=0;}
 function resume(){
   if(reducedMotion||document.hidden)return;
   if(!animationFrame)animationFrame=window.requestAnimationFrame(animate);
 }
 cards.forEach((card,i)=>card.addEventListener('click',()=>{
   goTo(i);
 }));
 prev?.addEventListener('click',()=>goTo(Math.round(position)-1));
 next?.addEventListener('click',()=>goTo(Math.round(position)+1));
 document.addEventListener('visibilitychange',()=>document.hidden?pause():resume());
 let touchStartX=0;
 track.addEventListener('touchstart',e=>{touchStartX=e.changedTouches[0].clientX;},{passive:true});
 track.addEventListener('touchend',e=>{
   const delta=e.changedTouches[0].clientX-touchStartX;
   if(Math.abs(delta)>35)goTo(Math.round(position)+(delta<0?1:-1));
 },{passive:true});
 window.addEventListener('resize',layout,{passive:true});
 updateDetails(active);
 layout();
 resume();
})();