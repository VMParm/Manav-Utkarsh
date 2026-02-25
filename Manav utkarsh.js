import React, { useState, useRef, useEffect } from 'react';
import { Upload, Image as ImageIcon, Sparkles, Download, RefreshCw, Trash2, Zap, LayoutTemplate, User, Shield, Smartphone, Users, Car, Leaf, Apple, Smile, Flame, Star, Sun, Flag, Facebook, Instagram, Share2, Home, Utensils } from 'lucide-react';

// --- Custom WhatsApp SVG Icon ---
const WhatsAppIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

// --- API Configuration ---
// In a real environment, these would be backend endpoints to protect keys.
const API_KEY = ""; // Provided by execution environment

// --- Watermark Function (Add Logo to Image) ---
const applyWatermark = (base64Image, logoSrc = 'MUM Logo-01.png') => {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const mainImg = new Image();
    mainImg.crossOrigin = "anonymous";

    mainImg.onload = () => {
      canvas.width = mainImg.width;
      canvas.height = mainImg.height;
      ctx.drawImage(mainImg, 0, 0);

      const logoImg = new Image();
      logoImg.crossOrigin = "anonymous";
      logoImg.onload = () => {
        // Logo ની સાઈઝ મુખ્ય ઈમેજની 25% પહોળાઈ જેટલી સેટ કરી છે
        const logoWidth = canvas.width * 0.25;
        const logoHeight = (logoImg.height / logoImg.width) * logoWidth;
        const padding = canvas.width * 0.03; // ખૂણાથી થોડી જગ્યા (3%)

        // Top Right પ્લેસમેન્ટ
        const x = canvas.width - logoWidth - padding;
        const y = padding;

        ctx.drawImage(logoImg, x, y, logoWidth, logoHeight);
        resolve(canvas.toDataURL('image/png'));
      };

      logoImg.onerror = () => {
        console.warn("Logo image could not be loaded. Returning original image.");
        resolve(base64Image);
      };

      logoImg.src = logoSrc;
    };

    mainImg.onerror = () => resolve(base64Image);
    mainImg.src = base64Image;
  });
};

// --- Style Presets (Custom User Prompts) ---
const STYLES = [
  {
    id: 'addiction_free',
    name: 'નવી સ્વતંત્રતા',
    description: 'Addiction-Free Healthy Life',
    prompt: 'Create a powerful 16:9 inspirational poster promoting an addiction-free India. Use the uploaded photo as identity 100% face match reference and portray the person as a confident motivational leader standing elevated in the foreground, clearly separate from any addictive elements. The face should look attractive, confident, expressive, and naturally enhanced with cinematic lighting while keeping identity recognizable. Behind the person, a large glowing map of India radiates golden and saffron light, symbolizing national strength and hope. In the lower mid-ground (not around the person), depict a group of shadowy silhouettes representing society struggling with addiction. Around those silhouettes (not near the main person), broken alcohol bottles, cigarettes, drugs, and harmful substances appear cracked and marked with bold red prohibition symbols, dissolving into light particles. The dissolving effect should clearly indicate transformation happening away from the leader, not centered on them. Subtle golden rays extend from the person toward the crowd, symbolizing inspiration and guidance helping others break free. Dramatic sunrise sky blending saffron, white, and blue tones enhances patriotic atmosphere. Add bold, elegant English typography at the top: “Reject Addiction. Embrace Freedom.” Below in strong refined font: “Vyasan-Mukt Bharat Starts With Us.” Cinematic composition, strong separation between leader and addiction elements, heroic posture, emotional yet uplifting tone, high contrast lighting, ultra-detailed modern inspirational poster, 8K resolution.',
    icon: <Shield className="w-5 h-5 text-red-900" />,
    color: 'from-red-600 to-orange-500',
    borderColor: 'border-red-500'
  },
  {
    id: 'social_media',
    name: 'જાગૃત પસંદગી',
    description: 'Social Media Awareness',
    prompt: 'Create a powerful 16:9 cinematic awareness poster about digital addiction and illusionary happiness. Use the uploaded photo as 100% face match identity reference and portray the person as a calm, confident, awakened figure standing at the boundary between two worlds. The person’s face should look attractive, expressive, and naturally enhanced with balanced lighting while keeping identity recognizable. On one side of the scene, show a glowing mobile-phone world: floating screens, endless scrolling feeds, artificial emojis, distorted smiling faces, dim blue light, people isolated in separate digital bubbles. The environment looks vibrant but slightly hollow and fading at the edges, symbolizing illusion. On the other side, show a bright real-world environment: family members talking face-to-face, friends laughing outdoors, books, sports activity, green nature, sunlight, strong body posture — symbolizing health, relationships, learning, and productivity. The person stands between these two worlds, gently pushing away a giant transparent smartphone screen that is cracking and dissolving into light particles. Warm golden sunrise light flows toward the real world side. Add bold elegant English typography at the top: “Escape the Illusion. Embrace Real Life.” Below in clean modern font: “Real Connections. Real Growth. Real Happiness.” Cinematic lighting, strong contrast between cool blue digital tones and warm golden real-life tones, emotional depth, symbolic storytelling, ultra-detailed, high-resolution modern motivational poster design, 8K quality.',
    icon: <Smartphone className="w-5 h-5 text-blue-300" />,
    color: 'from-blue-700 to-indigo-900',
    borderColor: 'border-blue-500'
  },
  {
    id: 'gharsabha',
    name: 'ઘરની શોભા',
    description: 'Family Spiritual Gathering',
    prompt: 'Create a heart-touching 16:9 handcrafted clay miniature world scene representing Gharsabha (family spiritual gathering). Use the uploaded photo as identity reference 100% face match and transform the person into a soft, beautifully sculpted clay figure with an attractive, gentle, and compassionate face while keeping identity recognizable. The scene should look like a handmade clay diorama inside a cozy home. All elements — walls, furniture, lamp, floor, books, and people — must appear made from warm textured modeling clay with visible handcrafted details and soft rounded shapes. The family structure must be fixed and clear: • The uploaded person at the center guiding the gathering. • The uploaded person’s spouse (if uploaded person is male, show a wife; if female, show a husband). • One grandfather and one grandmother seated respectfully. • One young son and one young daughter. No additional family members beyond these six people. The uploaded person is holding a small clay scripture book and lovingly guiding the family. All family members are seated in a circle on the floor, smiling warmly and listening with affection. The grandparents gently bless the children. The son and daughter sit close to their parents, showing emotional bonding and unity. Soft golden clay lamp light glows warmly in the center, symbolizing harmony and spiritual connection. Outside the clay window, a peaceful pastel evening sky made of clay enhances calmness. Add elegant, softly sculpted English clay-style typography integrated into the clay wall background: “Where Families Pray Together, They Stay Together.” Warm earthy tones, balanced composition with exactly six clay figures, emotional depth, handcrafted charm, inspirational and comforting atmosphere, ultra-detailed clay art, cinematic 16:9 composition, 8K resolution.',
    icon: <Home className="w-5 h-5 text-amber-200" />,
    color: 'from-amber-700 to-yellow-900',
    borderColor: 'border-amber-500'
  },
  {
    id: 'traffic',
    name: 'સુરક્ષિત સફર',
    description: 'Road Safety Rules',
    prompt: 'Create a powerful 16:9 traffic awareness poster in dramatic pen illustration style with strong symbolic contrast. Use the uploaded photo as identity reference 100% face match and portray the person as a calm, intelligent, and responsible citizen standing confidently on a clearly marked road. The face should look attractive, confident, and clearly recognizable, rendered in detailed black pen sketch with fine cross-hatching and elegant shading. The composition must clearly show two different road paths side by side: On the left side, depict a chaotic road illustrated in flowing red ink. The lane markings are broken and unclear. Within the red ink, show a symbolic accident scene — a crashed vehicle, a fallen traffic sign, scattered helmet, and blurred motion lines — drawn artistically without graphic detail. The red ink spreads like a warning stain, representing negligence and rule-breaking. On the right side, show a clean, disciplined road drawn in sharp black and white pen lines. Clear lane markings, vehicles stopping at signals, helmeted rider, seatbelt-wearing driver, zebra crossing respected, speed limit sign visible. This side should be bright and stable. The uploaded person stands firmly on the disciplined road, slightly ahead, pointing or gesturing toward proper traffic symbols as if guiding others to follow the rules. Their posture clearly communicates responsibility and leadership. The red ink from the chaotic side should visibly stop at the boundary line of the disciplined road, symbolizing that rule-following prevents disaster. Add bold handwritten-style English typography at the top: “Choose the Right Road.” Below in elegant pen lettering: “Traffic Rules Save Lives.” High-contrast black ink illustration with controlled red ink for the unsafe road only, minimal color usage, strong visual storytelling, dramatic yet clear awareness message, ultra-detailed inspirational pen-art poster, 8K resolution.',
    icon: <Car className="w-5 h-5 text-gray-200" />,
    color: 'from-gray-600 to-slate-800',
    borderColor: 'border-gray-500'
  },
  {
    id: 'environment',
    name: 'હરિયાળું ભવિષ્ય',
    description: 'Save Nature, Save Earth',
    prompt: 'Create a powerful 16:9 inspirational environmental awareness poster where the environment is artistically formed from natural elements such as leaves, vines, grass, flowers, tree bark textures, and flowing water patterns — but keep the uploaded person in natural human form (not made from leaves). Use the uploaded photo as identity reference 100% face match and portray the person as attractive, confident, and gently enhanced with warm natural sunlight while keeping identity recognizable. Show the person kneeling slightly and planting a young sapling into rich soil at the center of the composition. Their expression should reflect care, responsibility, and hope. Symbolically divide the scene into two halves: On the left side, depict a fading industrial environment — factories, smoke, cracked dry earth — formed from dull brown leaves and brittle bark textures. This side should look fragile and dissolving. On the right side, show lush green forests, flowing rivers, birds, butterflies, blooming flowers, and vibrant plant life — all richly detailed with organic textures. As the person plants the sapling, subtle magical realism elements appear: nearby trees gently bend their branches toward the person as if expressing gratitude; soft green light flows upward from the planted tree; leaves subtly form heart-like shapes in the air. A small Earth formed naturally from intertwined vines and greenery appears in the background sky, glowing softly to symbolize global impact. Sunlight rays filter warmly through tree branches above, illuminating the person and the sapling, symbolizing awareness and positive action. Add elegant English typography integrated naturally into the foliage: “The Earth Is Our Lifeline.” Below in refined lettering: “Plant Hope. Protect Our Future.” Rich natural green palette, warm golden sunlight, emotional storytelling, clear action-focused symbolism, ultra-detailed botanical realism with cinematic depth, inspiring and hopeful environmental poster design, 8K resolution.',
    icon: <Leaf className="w-5 h-5 text-green-400" />,
    color: 'from-green-600 to-emerald-900',
    borderColor: 'border-green-500'
  },
  {
    id: 'vegetarian',
    name: 'માનવતાનું લક્ષણ',
    description: 'Compassion is humanity',
    prompt: 'Create a powerful 16:9 poster in detailed carved stone / relief sculpture style. Use the uploaded photo as identity reference 100% face match and portray the person as a realistic, grounded human figure with a confident yet compassionate expression. The face should look attractive, natural, and clearly recognizable in sculpted stone texture — not divine or god-like. The person stands firmly at the center, extending one hand in a clear “stop” gesture. In front of the stop gesture, instead of a plain stone slab, carve a clearly recognizable stylized “cartoon-style meat piece” (like a classic illustrated steak shape) sculpted in stone. The meat piece appears cracked and breaking apart, and over it is carved a bold circular prohibition symbol (red-toned stone accent), clearly indicating rejection of meat consumption. The symbol should be visually obvious and easy to understand. On the brighter side of the composition, beautifully carved stone representations of fresh fruits, grains, lentils, vegetables, and a traditional satvik thali appear illuminated with subtle engraved light rays. These elements symbolize purity, nourishment, and natural human food. Peaceful carved animals (calf, goat, birds) stand safely behind the person, surrounded by engraved leaf patterns representing harmony with nature. The animals should look calm and protected. Dramatic side lighting enhances depth and shadow in the carving, creating a serious yet dignified emotional tone. Add bold engraved English typography within the stone texture: “Choose Compassion.” And below: “Say No to Cruelty. Choose Satvik Living.” Monumental yet human-centered composition, clear visual prohibition symbol, symbolic storytelling, detailed stone engraving texture, dignified and inspirational awareness poster, ultra-detailed 8K resolution. In the darker background, carve a distant small stone structure symbolizing a slaughterhouse with its gates visibly closed and chained (non-graphic), representing the end of cruelty.',
    icon: <Utensils className="w-5 h-5 text-green-100" />,
    color: 'from-green-500 to-yellow-400',
    borderColor: 'border-green-400'
  },
  {
    id: 'kids',
    name: 'સંસ્કારથી શરૂઆત',
    description: 'Values & Bright Future',
    prompt: 'Create a heartwarming 16:9 whimsical cartoon storybook-style poster about value-based children’s development through BAPS Bal Sabha. Use the uploaded photo as identity reference 100% face match and transform the person into a joyful, kind-hearted animated guide character with an attractive, expressive, and beautifully enhanced face while keeping identity recognizable. The person stands slightly elevated in a magical storybook world, warmly guiding smiling children gathered around. The children look inspired and full of potential. Soft rounded outlines, bright pastel colors, golden sunrise glow, and playful clouds fill the sky. Children are planting glowing “value seeds” in the ground. From those seeds grow magical trees shaped like books, peace doves, shining stars, and lotus flowers — symbolizing wisdom, harmony, and progress. In the background, subtle shadowy shapes of confusion gently fade away into light, showing transformation without negativity. Sparkles, butterflies, and a soft temple silhouette in the distance enhance the spiritual warmth. At the top of the poster, in cheerful yet elegant storybook-style typography, clearly display: “BAPS Bal Sabha” Below it in playful script: “Today’s Values, Tomorrow’s Leaders.” Warm Indian-inspired color palette, soft glowing edges, dreamy illustration style, emotional yet joyful atmosphere, highly detailed cartoon storybook art, inspirational and shareable, 8K resolution.',
    icon: <Smile className="w-5 h-5 text-yellow-300" />,
    color: 'from-yellow-600 to-orange-700',
    borderColor: 'border-yellow-400'
  },
  {
    id: 'youth',
    name: 'ભારતનું ભવિષ્ય',
    description: 'Focus & Empowerment',
    prompt: 'Create a powerful 16:9 dynamic inspirational poster about value-driven youth transformation through BAPS Yuva Sabha. Use the uploaded photo as 100% face match identity reference and portray the person as a confident, motivating youth mentor standing slightly elevated at the forefront. The face must exactly resemble the uploaded photo, looking attractive, sharp, intelligent, expressive, and naturally enhanced with cinematic lighting while remaining fully recognizable. The composition must include only two representative youth figures — one young man and one young woman — placed on separate sides of the frame with clear visual separation. On the left side, show a single disciplined young man representing male youth. Around him, create small glowing floating visual panels that depict only male-related qualities and actions: • Delivering a respectful discourse. • Performing seva (community service). • Showing humility (folded hands posture). • Respecting elders (traditional gesture). • Studying or working responsibly. • Demonstrating honesty and integrity. These panels must contain only the young man — no female figures in these scenes. On the right side, show a single graceful young woman representing female youth. Around her, create similar glowing floating panels that depict only female-related virtues and actions: • Leadership with dignity. • Cultural skill (music, art, scripture reading). • Compassionate service. • Respectful conduct. • Confidence with modesty. • Responsibility and integrity. These panels must contain only the young woman — no male figures in these scenes. Ensure no overlapping visuals between the male and female representations. Their virtue panels must remain clearly separated on their respective sides. A glowing sunrise horizon spreads warm saffron and golden light behind both figures, symbolizing a bright future. The uploaded person stands centered in the foreground, gently extending one hand toward each youth representative, symbolizing guidance and inspiration. Subtle golden rays flow from the mentor toward both sides independently, showing character development through direction. Add bold modern English typography at the top: “BAPS Yuva Sabha” Below it in strong high-contrast lettering: “Power With Purpose | Shaping Leaders With Character.” Cinematic depth, balanced symmetry, strong saffron-golden tones, disciplined composition, no cross-gender panel mixing, ultra-detailed modern motivational poster design, 8K resolution.',
    icon: <Flame className="w-5 h-5 text-orange" />,
    color: 'from-orange-600 to-red-600',
    borderColor: 'border-orange-500'
  },
  {
    id: 'women',
    name: 'શક્તિમય ઉન્નતિ',
    description: 'Grace & Inner Strength',
    prompt: 'Create a powerful 16:9 cinematic inspirational poster celebrating the strength, dignity, and cultural greatness of Indian womanhood. Use the uploaded photo as 100% face match identity reference and portray the person as a confident and respectful supporter of women’s upliftment, standing slightly forward with a calm, proud, and inspiring expression. The face should look attractive, intelligent, and naturally enhanced with warm golden cinematic lighting while keeping identity recognizable. Behind the person, create a majestic layered montage representing India’s timeless legacy of empowered women. On one side, artistic painterly silhouettes inspired by legendary courage (symbolic warrior queen figure), devotion (symbolic saintly woman with veena), ideal virtue (symbolic graceful queen figure), and strong moral character (symbolic traditional woman with radiant aura). These figures should be elegant, symbolic, and dignified — not literal portraits. On the other side, show modern empowered Indian women in education, leadership, service, arts, and spirituality — standing confidently in soft saffron and golden light. A glowing outline of India radiates subtly in the background, symbolizing Bharat as the land that honors womanhood. Gentle saffron and rose-gold rays spread across the sky, representing respect, maryada, and upliftment. The uploaded person stands as a motivating presence encouraging this dignified progress. At the top, display bold elegant English typography: “BAPS Women’s Upliftment Activities” Below it in refined modern font: “Celebrating the Eternal Strength of Indian Women with Dignity.” Cinematic depth, high contrast golden lighting, graceful yet powerful composition, patriotic undertones, inspirational and culturally rich atmosphere, ultra-detailed modern poster design, 8K resolution.',
    icon: <Star className="w-5 h-5 text-pink-300" />,
    color: 'from-pink-500 to-purple-600',
    borderColor: 'border-pink-500'
  },
  {
    id: 'hindu_org',
    name: 'વિશ્વશાંતીના સાધન',
    description: 'We have this',
    prompt: 'Create a powerful 16:9 epic comic book style transformation poster showing the world being lifted from chaos into peace through three timeless instruments: Shastra, Mandir, and Sant. Use the uploaded photo as 100% face match identity reference and portray the person as a heroic yet calm spiritual guide standing at the dramatic boundary between two worlds. The face must closely match the uploaded photo, looking attractive, sharp, expressive, and clearly recognizable in high-detail comic illustration style with bold ink outlines and cinematic shading. The uploaded person must wear their natural traditional attire (no saffron robes added). Clothing should remain culturally appropriate and realistic to the uploaded identity, rendered in dynamic comic shading and wind motion effects. Divide the Earth visually into two intense comic-style halves: On the left side, show the globe surrounded by dark storm clouds, chaotic energy lines, fractured panel effects, and symbolic silhouettes representing conflict, deception, addiction, distractions, and confusion. Use cool blue-grey tones with dynamic motion lines and dramatic shadowing (non-violent symbolism only). On the right side, depict the Earth glowing brightly with golden sunrise rays, peaceful cities, smiling silhouettes, and radiant harmony. Use warm saffron and golden tones with halftone comic textures and burst light effects. Between these two halves, illustrate three powerful radiant comic-style forces pulling the Earth toward peace with bold energy beams: • A glowing open scripture emitting explosive golden “wisdom rays” with dynamic comic burst lines (Shastra). • A majestic BAPS-style mandir illustrated in heroic perspective, glowing with divine light beams (Mandir). • A strong saffron-robed saint silhouette (separate from the uploaded person) in blessing posture, robes flowing with dynamic motion lines, radiating golden aura waves. This figure clearly represents Sant but must not resemble the uploaded person. The three forces connect with bold glowing energy streams converging toward the transforming Earth. The uploaded person stands in the foreground in a dynamic heroic stance, one hand extended toward the three instruments and the other toward the Earth, symbolizing leadership and commitment. Add subtle comic-style speed lines and energy aura around them. Add bold comic-style typography at the top in large dramatic lettering: “WHAT BRINGS WORLD PEACE?” Below in strong block comic font with slight 3D shadow effect: “SHASTRA. MANDIR. SAINT.” At the bottom in clean modern comic caption style: “FROM CHAOS TO HARMONY.” High contrast ink lines, halftone textures, dramatic lighting, dynamic perspective, bold color separation (cool chaos vs warm peace), graphic novel epic atmosphere, ultra-detailed 8K resolution.',
    icon: <Sun className="w-5 h-5 text-yellow-300" />,
    color: 'from-orange-500 to-amber-600',
    borderColor: 'border-orange-400'
  },
  {
    id: 'patriotism',
    name: 'ધર્મનું રૂપ',
    description: 'Sanatan Dharma Pride',
    prompt: 'Create a grand 16:9 cinematic spiritual poster clearly expressing that BAPS is the living, pure expression of Sanatan Dharma. Use the uploaded photo as 100% face match identity reference and portray the person as a calm, confident spiritual representative standing at the center foreground. The face should look attractive, intelligent, serene, and naturally enhanced with soft golden spiritual lighting while keeping identity recognizable. In the background, create a majestic cosmic foundation representing “Sanatan” — vast galaxies, sacred geometry patterns, glowing Sanskrit manuscript textures, subtle Vedic symbols, and timeless cosmic light blending together in saffron-gold and deep blue tones. This background should feel eternal and infinite. From this eternal cosmic foundation, a radiant temple silhouette (symbolizing BAPS) should emerge seamlessly, glowing with golden light — showing that BAPS rises directly from Sanatan’s eternal truth. The transition between cosmic Sanatan light and the temple form should feel continuous and unified, not separate. A vertical column of divine light connects the eternal cosmic realm above to the temple below, symbolizing Akshar–Purushottam philosophy flowing into living tradition. The uploaded person stands confidently in front, holding and waving a saffron Dharma flag. The flag should be flowing dynamically in the wind and prominently display a radiant golden “ॐ” symbol at its center. The flag is illuminated by the same divine light descending from the cosmic Sanatan foundation, symbolizing living commitment to eternal truth. One hand firmly holds the flagstaff while the posture reflects dignity, devotion, and strength. At the top, display bold, elegant English typography: “Sanatan. Eternal.” Directly below in strong high-contrast modern font: “BAPS – The Living Form of Sanatan.” Add a refined tagline at the bottom: “Timeless Truth. Present Manifestation.” Cinematic depth, strong saffron and golden radiance, cosmic-to-temple visual continuity, flowing flag motion, powerful yet dignified tone, ultra-detailed 8K resolution.',
    icon: <Flag className="w-5 h-5 text-white" />,
    color: 'from-orange-700 to-red-900',
    borderColor: 'border-orange-500'
  }
];

export default function App() {
  const [selectedStyle, setSelectedStyle] = useState(STYLES[0]);
  const [referenceImage, setReferenceImage] = useState(null); 
  const [generatedImage, setGeneratedImage] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);
  const [shareMessage, setShareMessage] = useState(''); // State for share feedback
  
  const fileInputRef = useRef(null);

  // --- Image Handling ---

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file) => {
    if (file.size > 5 * 1024 * 1024) {
      setError("File size too large. Please upload an image under 5MB.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setReferenceImage(reader.result);
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const clearReference = () => {
    setReferenceImage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // --- API Logic ---

  const generateImage = async () => {
    setIsGenerating(true);
    setError(null);
    setGeneratedImage(null);

    try {
      let finalPrompt = selectedStyle.prompt;

      let apiUrl = '';
      let payload = {};

      if (referenceImage) {
        apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image-preview:generateContent?key=${API_KEY}`;
        
        const base64Data = referenceImage.split(',')[1];
        const mimeType = referenceImage.split(';')[0].split(':')[1];

        const structureInstruction = " Use the attached reference image as the primary subject. Strictly maintain the person's facial features and likeness. Apply the visual style described in the text prompt to this person.";

        payload = {
          contents: [{
            parts: [
              { text: finalPrompt + structureInstruction },
              { inlineData: { mimeType: mimeType, data: base64Data } }
            ]
          }],
          generationConfig: {
            responseModalities: ['IMAGE'] 
          }
        };

      } else {
        apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${API_KEY}`;
        
        payload = {
          instances: [
            { prompt: finalPrompt }
          ],
          parameters: {
            sampleCount: 1,
            aspectRatio: "1:1"
          }
        };
      }

      const makeRequest = async (retryCount = 0) => {
        try {
          const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });

          if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
          }

          const data = await response.json();
          return data;
        } catch (err) {
          if (retryCount < 3) {
            await new Promise(r => setTimeout(r, Math.pow(2, retryCount) * 1000));
            return makeRequest(retryCount + 1);
          }
          throw err;
        }
      };

      const result = await makeRequest();

      let generatedBase64 = '';
      
      if (referenceImage) {
        if (result.candidates && result.candidates[0].content && result.candidates[0].content.parts) {
            const part = result.candidates[0].content.parts.find(p => p.inlineData);
            if (part) {
                generatedBase64 = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
            } else {
                 throw new Error("No image data returned from Gemini.");
            }
        }
      } else {
        if (result.predictions && result.predictions[0]) {
          generatedBase64 = `data:image/png;base64,${result.predictions[0].bytesBase64Encoded}`;
        } else {
             throw new Error("No image data returned from Imagen.");
        }
      }

      if (!generatedBase64) throw new Error("Failed to parse image from response.");
      
      // AI ઈમેજ જનરેટ થયા પછી તેના પર ડિફોલ્ટ લોગો સેટ કરો
      const finalImageWithLogo = await applyWatermark(generatedBase64);
      setGeneratedImage(finalImageWithLogo);

    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadImage = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = `stylemorph-${selectedStyle.id}-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  // --- Sharing Logic ---
  const shareToPlatform = async (platformName) => {
    if (!generatedImage) return;

    try {
      // Convert base64 to a Blob, then to a File object
      const response = await fetch(generatedImage);
      const blob = await response.blob();
      const file = new File([blob], `stylemorph-${selectedStyle.id}.png`, { type: 'image/png' });

      // Check if native Web Share API supports file sharing
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `My StyleMorph Art - ${selectedStyle.name}`,
          text: `Check out this awesome AI art I made for ${selectedStyle.name}!`,
          files: [file]
        });
      } else {
        // Fallback for Desktop Browsers that don't support direct file sharing
        setShareMessage(`Direct sharing via browser is unavailable. Please download the image to share on ${platformName}.`);
        setTimeout(() => setShareMessage(''), 5000); // Hide after 5 seconds
      }
    } catch (error) {
      // Ignore AbortError which happens if the user cancels the share sheet
      if (error.name !== 'AbortError') {
        setShareMessage("Something went wrong while trying to share. Try downloading it instead.");
        setTimeout(() => setShareMessage(''), 5000);
      }
    }
  };

  return (
    <div className="min-h-screen text-gray-100 font-sans selection:bg-orange-500 selection:text-white relative z-0">
      
      {/* Sci-Fi Background Gradient */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#0a0514] via-[#2a0845] to-[#8a2300] z-[-1]"></div>
      
      {/* Subtle Grid Overlay (Sci-Fi feel) */}
      <div className="fixed inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05] z-[-1]"></div>

      {/* Toast Notification for Sharing */}
      {shareMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-xl border border-orange-500/50 text-orange-100 px-6 py-3 rounded-full text-sm font-medium z-50 shadow-[0_0_20px_rgba(234,88,12,0.4)] animate-in fade-in slide-in-from-bottom-4">
          {shareMessage}
        </div>
      )}

      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-md sticky top-0 z-10 shadow-[0_4px_30px_rgba(0,0,0,0.3)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-purple-600 flex items-center justify-center shadow-[0_0_15px_rgba(234,88,12,0.5)] border border-white/20">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-black tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 drop-shadow-[0_0_10px_rgba(234,88,12,0.5)]">
              માનવ ઉત્કર્ષ પ્રેરણા
            </h1>
          </div>
          <div className="text-xs font-mono text-orange-400/80 flex items-center space-x-2 bg-black/30 px-3 py-1.5 rounded-full border border-orange-500/20 shadow-[0_0_10px_rgba(234,88,12,0.1)]">
            <span className="w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,1)] animate-pulse"></span>
            <span className="tracking-widest">SYS_ONLINE</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Panel: Controls */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* 1. Reference Image Upload */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-orange-200/70 uppercase tracking-widest flex items-center gap-2 drop-shadow-md">
                  <User className="w-4 h-4 text-orange-400" /> 
                  Reference Data
                </h2>
                {referenceImage && (
                  <button 
                    onClick={clearReference}
                    className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors bg-red-500/10 px-2 py-1 rounded-md border border-red-500/20"
                  >
                    <Trash2 className="w-3 h-3" /> Purge
                  </button>
                )}
              </div>

              <div 
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className={`
                  relative border-2 border-dashed rounded-2xl transition-all duration-300 overflow-hidden h-64 group backdrop-blur-xl shadow-lg
                  ${referenceImage 
                    ? 'border-orange-500/50 bg-white/5 shadow-[0_0_20px_rgba(234,88,12,0.1)]' 
                    : 'border-purple-500/30 hover:border-orange-500/60 hover:bg-white/10 bg-black/30'
                  }
                `}
              >
                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />

                {referenceImage ? (
                  <img 
                    src={referenceImage} 
                    alt="Reference" 
                    className="w-full h-full object-cover opacity-90 mix-blend-lighten"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-purple-300/60 group-hover:text-orange-300/90 transition-colors pointer-events-none">
                    <div className="w-14 h-14 rounded-full bg-black/40 border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(234,88,12,0.4)] transition-all">
                      <Upload className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-mono tracking-wide">INITIALIZE_UPLOAD</p>
                    <p className="text-xs mt-1 text-purple-400/50 font-mono">Input face matrix</p>
                  </div>
                )}
                
                {/* Overlay Badge */}
            {referenceImage && (
              <div className="absolute top-3 right-3 bg-orange-500/20 backdrop-blur-md text-xs px-2 py-1 rounded-md border border-orange-500/50 text-orange-200 shadow-[0_0_10px_rgba(234,88,12,0.3)] font-mono">
                LINK_ACTIVE
              </div>
            )}
          </div>
        </div>

        {/* 2. Style Selection */}
        <div className="space-y-3">
           <h2 className="text-sm font-bold text-orange-200/70 uppercase tracking-widest flex items-center gap-2 drop-shadow-md">
              <LayoutTemplate className="w-4 h-4 text-purple-400" /> 
              Select Sequence
            </h2>
              <div className="grid grid-cols-1 gap-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {STYLES.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedStyle(style)}
                    className={`
                      relative p-4 rounded-xl border text-left transition-all duration-300 group flex items-center gap-4 backdrop-blur-md
                      ${selectedStyle.id === style.id 
                        ? `bg-orange-500/10 border-orange-500/60 shadow-[0_0_15px_rgba(234,88,12,0.3)]` 
                        : 'bg-black/20 border-white/5 hover:border-purple-500/40 hover:bg-white/5'
                      }
                    `}
                  >
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${style.color} shadow-lg border border-white/20`}>
                       <div className="text-white drop-shadow-md">{style.icon}</div>
                    </div>
                    
                    <div className="flex-1">
                        <h3 className={`font-semibold text-sm tracking-wide ${selectedStyle.id === style.id ? 'text-orange-300' : 'text-purple-200'}`}>
                            {style.name}
                        </h3>
                    </div>

                    {/* Active Indicator */}
                    {selectedStyle.id === style.id && (
                       <div className="absolute top-1/2 -translate-y-1/2 right-4 w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,1)]" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={generateImage}
              disabled={isGenerating}
              className={`
                w-full py-4 rounded-xl font-black tracking-widest uppercase transition-all transform active:scale-[0.98]
                flex items-center justify-center gap-3 mt-4 backdrop-blur-lg border overflow-hidden relative
                ${isGenerating 
                  ? 'bg-black/40 border-white/10 cursor-not-allowed text-purple-400/50' 
                  : `bg-gradient-to-r from-purple-700/80 via-pink-600/80 to-orange-600/80 text-white border-white/30 hover:border-orange-400/80 shadow-[0_0_20px_rgba(234,88,12,0.3)] hover:shadow-[0_0_30px_rgba(234,88,12,0.6)]`
                }
              `}
            >
              {/* Subtle sweep animation for SciFi effect */}
              {!isGenerating && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
              )}
              
              {isGenerating ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin text-orange-500" />
                  PROCESSING...
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5 text-orange-200" />
                  Generate my post
                </>
              )}
            </button>
            
            {error && (
              <div className="p-4 bg-red-900/30 backdrop-blur-md border border-red-500/50 rounded-xl text-sm text-red-300 shadow-[0_0_15px_rgba(239,68,68,0.2)] font-mono">
                ERROR: {error}
              </div>
            )}

          </div>

          {/* Right Panel: Result */}
          <div className="lg:col-span-7 bg-black/20 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 flex flex-col h-[600px] lg:h-auto relative shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
            
            {/* Decorative Tech Corners */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-orange-500/50 rounded-tl-3xl"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-orange-500/50 rounded-tr-3xl"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-orange-500/50 rounded-bl-3xl"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-orange-500/50 rounded-br-3xl"></div>

            <div className="flex-1 flex flex-col items-center justify-center relative w-full h-full min-h-[400px]">
              
              {generatedImage ? (
                <div className="relative w-full h-full flex items-center justify-center animate-in fade-in zoom-in duration-500 group">
                  <img 
                    src={generatedImage} 
                    alt="Generated Art" 
                    className="max-w-full max-h-full rounded-xl shadow-[0_0_30px_rgba(234,88,12,0.2)] border border-white/20 object-contain"
                  />
                  
                  {/* Action Buttons Overlay (Download + Social Share) */}
                  <div className="absolute top-4 right-4 flex flex-col items-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    
                    <button 
                      onClick={downloadImage}
                      className="bg-black/60 backdrop-blur-md hover:bg-orange-600/80 text-orange-100 px-5 py-2.5 rounded-xl border border-orange-500/30 hover:border-orange-400 transition-all group/btn flex items-center gap-2 shadow-[0_0_15px_rgba(234,88,12,0.3)]"
                      title="Extract Data"
                    >
                      <Download className="w-5 h-5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      <span className="text-sm font-bold tracking-widest font-mono">EXTRACT</span>
                    </button>

                    <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md p-2 rounded-2xl border border-white/10 shadow-xl">
                      <button 
                        onClick={() => shareToPlatform('WhatsApp')}
                        className="bg-[#25D366]/80 hover:bg-[#25D366] text-white p-2.5 rounded-xl transition-all hover:scale-110 shadow-lg border border-white/20"
                        title="Share on WhatsApp"
                      >
                        <WhatsAppIcon className="w-5 h-5" />
                      </button>

                      <button 
                        onClick={() => shareToPlatform('Instagram')}
                        className="bg-gradient-to-br from-[#833AB4]/80 via-[#FD1D1D]/80 to-[#F56040]/80 hover:from-[#833AB4] hover:via-[#FD1D1D] hover:to-[#F56040] text-white p-2.5 rounded-xl transition-all hover:scale-110 shadow-lg border border-white/20"
                        title="Share on Instagram"
                      >
                        <Instagram className="w-5 h-5" />
                      </button>

                      <button 
                        onClick={() => shareToPlatform('Facebook')}
                        className="bg-[#1877F2]/80 hover:bg-[#1877F2] text-white p-2.5 rounded-xl transition-all hover:scale-110 shadow-lg border border-white/20"
                        title="Share on Facebook"
                      >
                        <Facebook className="w-5 h-5" />
                      </button>
                    </div>

                  </div>
                </div>
              ) : (
                <div className="text-center text-purple-300/60 flex flex-col items-center">
                  <div className={`w-28 h-28 rounded-full bg-black/30 border border-white/5 backdrop-blur-md flex items-center justify-center mb-6 shadow-inner ${isGenerating ? 'animate-pulse border-orange-500/50 shadow-[0_0_20px_rgba(234,88,12,0.2)]' : ''}`}>
                    {isGenerating ? (
                      <div className="relative flex items-center justify-center">
                         <div className="absolute w-20 h-20 border-t-2 border-orange-500 rounded-full animate-spin"></div>
                         <div className="absolute w-16 h-16 border-b-2 border-purple-500 rounded-full animate-spin reverse"></div>
                         <Zap className="w-8 h-8 text-orange-400 animate-pulse" />
                      </div>
                    ) : (
                      <ImageIcon className="w-12 h-12 text-purple-400/50" />
                    )}
                  </div>
                  <h3 className="text-xl font-bold tracking-widest font-mono text-orange-200/80 mb-2 drop-shadow-md">
                    {isGenerating ? "SYNTHESIZING..." : "STANDBY MODE"}
                  </h3>
                  <p className="text-sm max-w-xs mx-auto text-purple-200/50 font-mono leading-relaxed">
                    {isGenerating 
                      ? "Neural network is rendering visual data matrix. Please wait..." 
                      : "Awaiting input parameters. Upload face matrix and select sequence."}
                  </p>
                </div>
              )}
            </div>

            {/* Prompt Preview (Debug/Info) */}
            {generatedImage && (
              <div className="mt-4 pt-4 border-t border-white/10 w-full">
                <div className="flex items-center gap-2 mb-2">
                   <span className="text-[10px] font-bold text-orange-400/80 uppercase tracking-widest font-mono">Sequence Data:</span>
                </div>
                <p className="text-xs text-purple-300/70 font-mono line-clamp-2 leading-relaxed bg-black/30 p-3 rounded-xl border border-white/5">
                  {selectedStyle.prompt}
                </p>
              </div>
            )}
          </div>

        </div>
      </main>
      
      {/* Custom Scrollbar CSS for SciFi look */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(0,0,0,0.2); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(234,88,12,0.3); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(234,88,12,0.6); }
      `}} />
    </div>
  );
}