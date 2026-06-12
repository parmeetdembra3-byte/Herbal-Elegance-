/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';

interface ProductImageProps {
  imageKey: string;
  alt: string;
  className?: string;
  editable?: boolean;
  onImageReplace?: (base64: string) => void;
}

export const ProductImage: React.FC<ProductImageProps> = ({
  imageKey,
  alt,
  className = '',
  editable = false,
  onImageReplace
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      alert("Invalid format! Please upload a JPG, PNG, or WEBP image.");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string' && onImageReplace) {
        onImageReplace(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (editable) setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (editable && e.dataTransfer.files?.[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const triggerSelect = () => {
    if (editable && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const isDefault = imageKey.startsWith('default-');

  // Render high fidelity vector representations matching the user's uploaded references exactly!
  const renderDefaultSvg = () => {
    switch (imageKey) {
      case 'default-hair-oil':
        return (
          <svg className="w-full h-full object-contain" viewBox="0 0 400 500" fill="none" xmlns="http://www.w3.org/2000/svg" id="svg-hair-oil">
            <rect width="400" height="500" fill="#F4F6F3" />
            <circle cx="200" cy="230" r="160" fill="#E8EDE6" />
            
            {/* Liquid / Herb reflections behind */}
            <path d="M120 420 C 120 420, 200 450, 280 420" stroke="#7D8D70" strokeWidth="3" strokeLinecap="round" strokeDasharray="5 5" />
            
            {/* Amla fruits */}
            <circle cx="120" cy="390" r="24" fill="#A8C39E" />
            <circle cx="120" cy="390" r="24" stroke="#7D9674" strokeWidth="2" />
            <path d="M120 366 C 125 375, 120 390, 110 395" stroke="#688060" strokeWidth="1.5" />
            
            <circle cx="280" cy="405" r="28" fill="#B2CFA7" />
            <circle cx="280" cy="405" r="28" stroke="#7D9674" strokeWidth="2" />
            
            {/* Botanical rosemary sprigs & leaves */}
            <path d="M250 420 L290 350" stroke="#4A6540" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M270 385 C285 375, 295 380, 290 385" stroke="#4A6540" strokeWidth="2.5" />
            <path d="M260 402 C250 390, 240 395, 252 402" stroke="#4A6540" strokeWidth="2.5" />
            <path d="M280 368 C295 360, 305 365, 298 370" stroke="#4A6540" strokeWidth="2.5" />

            {/* Bottle stand / shadow */}
            <ellipse cx="200" cy="435" rx="90" ry="12" fill="#D2DBD0" />
            <ellipse cx="200" cy="439" rx="72" ry="6" fill="#BDC9BA" />

            {/* White Bottle Core */}
            <g transform="translate(0, -10)">
              {/* Bottle pump mechanism */}
              <rect x="188" y="145" width="24" height="25" fill="#CCCCCC" rx="3" />
              <rect x="188" y="145" width="24" height="25" stroke="#999999" strokeWidth="1" />
              <path d="M200 145 L200 115" stroke="#DCDCDC" strokeWidth="10" strokeLinecap="round" />
              <path d="M185 110 H215" stroke="#E5E5E5" strokeWidth="12" strokeLinecap="round" />
              {/* Pump spout */}
              <path d="M185 110 C165 110, 150 115, 140 125" stroke="#E5E5E5" strokeWidth="10" strokeLinecap="round" />
              {/* Silver collar */}
              <rect x="182" y="165" width="36" height="15" fill="url(#silver-grad)" rx="2" />

              {/* White Bottle Body */}
              <path d="M165 180 C165 180, 160 190, 160 210 V400 C160 415, 170 425, 185 425 H215 C230 425, 240 415, 240 400 V210 C240 190, 235 180, 235 180 H165Z" fill="#FFFFFF" />
              {/* Soft gloss shading */}
              <path d="M162 210 V400 C162 411, 168 418, 178 421 V188 C170 192, 162 201, 162 210Z" fill="#F6F6F6" />
              
              {/* Highlight reflection */}
              <path d="M228 185 V420" stroke="#FAFAFA" strokeWidth="4" strokeLinecap="round" opacity="0.6" />

              {/* Green/White Label */}
              <rect x="164" y="222" width="72" height="175" fill="#FFFFFF" stroke="#688060" strokeWidth="1.2" />
              <rect x="166" y="224" width="68" height="171" fill="#FFFFFF" stroke="#E5E5E5" strokeWidth="1" />
              <rect x="166" y="224" width="68" height="40" fill="#FAFAFA" />

              <text x="200" y="238" fill="#1A331E" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif" letterSpacing="0.5">HERBAL</text>
              <text x="200" y="247" fill="#1A331E" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif" letterSpacing="1">ELEGANCE</text>
              <path d="M178 253 H222" stroke="#A2BC9E" strokeWidth="1" />
              <text x="200" y="261" fill="#4B6344" fontSize="4.5" textAnchor="middle" fontFamily="sans-serif">HERBAL CARE SERIES</text>
              
              {/* Main title */}
              <text x="200" y="280" fill="#151714" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">Herbal</text>
              <text x="200" y="293" fill="#151714" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">Hair Fall Oil</text>

              {/* Tiny flag and details */}
              <rect x="174" y="303" width="52" height="10" fill="#2D6039" rx="1" />
              <text x="200" y="310" fill="#FFFFFF" fontSize="4" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif" letterSpacing="0.3">Key Benefits</text>

              <text x="178" y="324" fill="#333333" fontSize="4.2" fontFamily="sans-serif">✓ Reduce Hair Fall</text>
              <text x="178" y="331" fill="#333333" fontSize="4.2" fontFamily="sans-serif">✓ Promotes Growth</text>
              <text x="178" y="338" fill="#333333" fontSize="4.2" fontFamily="sans-serif">✓ Strengthens Roots</text>
              <text x="178" y="345" fill="#333333" fontSize="4.2" fontFamily="sans-serif">✓ 100% Natural Oil</text>

              <path d="M178 354 H222" stroke="#688060" strokeWidth="0.8" />
              
              {/* Bottom badge */}
              <text x="200" y="369" fill="#1A331E" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">200ml</text>
            </g>

            {/* Definitions */}
            <defs>
              <linearGradient id="silver-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8F8F8F" />
                <stop offset="35%" stopColor="#DFDFDF" />
                <stop offset="50%" stopColor="#FFFFFF" />
                <stop offset="65%" stopColor="#DFDFDF" />
                <stop offset="100%" stopColor="#8F8F8F" />
              </linearGradient>
            </defs>
          </svg>
        );

      case 'default-styling-gel':
        return (
          <svg className="w-full h-full object-contain" viewBox="0 0 400 500" fill="none" xmlns="http://www.w3.org/2000/svg" id="svg-styling-gel">
            <rect width="400" height="500" fill="#131413" />
            <circle cx="200" cy="240" r="150" fill="url(#bg-radial)" opacity="0.3" />

            {/* Glowing botanical background elements */}
            <path d="M80 340 H320" stroke="#2B3625" strokeWidth="3" opacity="0.5" />
            {/* Aloe vera slice */}
            <g transform="translate(70, 310) scale(0.6)">
              <path d="M20 70 Q50 20, 110 20 Q80 80, 20 70" fill="#5F8A4F" stroke="#87B376" strokeWidth="4" />
              <path d="M30 65 Q55 35, 100 30" stroke="#A9E094" strokeWidth="3" strokeLinecap="round" />
              <circle cx="50" cy="50" r="4" fill="#A9E094" />
              <circle cx="75" cy="42" r="3" fill="#A9E094" />
            </g>

            <g transform="translate(260, 330) scale(0.6) rotate(35)">
              <path d="M20 70 Q50 20, 110 20 Q80 80, 20 70" fill="#4B6C3F" stroke="#72A162" strokeWidth="4" />
              <circle cx="60" cy="45" r="4" fill="#87B376" />
            </g>

            {/* Shadows */}
            <ellipse cx="200" cy="385" rx="140" ry="24" fill="#000000" opacity="0.8" />
            <ellipse cx="200" cy="390" rx="100" ry="12" fill="#000000" opacity="0.6" />

            {/* Gel Jar Tub */}
            <g transform="translate(0, -10)">
              {/* Jar lid */}
              <rect x="110" y="195" width="180" height="42" fill="url(#dark-metal)" rx="12" />
              <rect x="110" y="195" width="180" height="42" stroke="url(#gold-grad)" strokeWidth="1.5" rx="12" opacity="0.9" />
              <ellipse cx="200" cy="195" rx="90" ry="12" fill="#242624" />
              <ellipse cx="200" cy="195" rx="90" ry="12" stroke="url(#gold-grad)" strokeWidth="1" />

              {/* Gold text / design on top of cover */}
              <text x="200" y="210" fill="url(#gold-grad)" fontSize="5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif" letterSpacing="2">HERBAL ELEGANCE</text>
              <line x1="140" y1="214" x2="260" y2="214" stroke="url(#gold-grad)" strokeWidth="0.5" />
              <text x="200" y="222" fill="#FFFFFF" fontSize="6" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif" letterSpacing="1">STRONG HOLD • NATURAL SHINE</text>

              {/* Jar Body */}
              <path d="M113 234 C113 234, 110 245, 110 260 V340 C110 361, 128 375, 150 375 H250 C272 375, 290 361, 290 340 V260 C290 245, 287 234, 287 234 H113Z" fill="url(#dark-metal)" />
              <path d="M113 234 C113 234, 110 245, 110 260 V340 C110 361, 128 375, 150 375 H250 C272 375, 290 361, 290 340 V260 C290 245, 287 234, 287 234 H113Z" stroke="#222222" strokeWidth="1" />

              {/* Highlight gloss lines on the dark black glass */}
              <path d="M114 260 V340 C114 354, 122 362, 134 366" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.25" />
              <path d="M286 260 V340" stroke="#FFFFFF" strokeWidth="2" opacity="0.1" />

              {/* Premium Label Design inside jar */}
              <g transform="translate(118, 245)">
                <rect x="0" y="0" width="164" height="110" fill="#131413" rx="4" />
                <rect x="1" y="1" width="162" height="108" fill="#181A18" stroke="url(#gold-grad)" strokeWidth="1" rx="3" />
                
                {/* Gold emblem */}
                <path d="M82 10 L88 17 L82 24 L76 17 Z" fill="url(#gold-grad)" />
                <circle cx="82" cy="17" r="2" fill="#181A18" />

                <text x="82" y="32" fill="url(#gold-grad)" fontSize="4.5" textAnchor="middle" fontFamily="sans-serif" letterSpacing="0.8">HERBAL ELEGANCE</text>
                
                {/* Big typography HAIR GEL */}
                <text x="82" y="58" fill="#FFFFFF" fontSize="19" fontWeight="extrabold" textAnchor="middle" fontFamily="sans-serif" letterSpacing="0.5">HAIR GEL</text>
                
                {/* Hold rating */}
                <text x="82" y="70" fill="url(#gold-grad)" fontSize="5.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif" letterSpacing="1.2">STRONG HOLD • NATURAL SHINE</text>
                
                <line x1="30" y1="78" x2="134" y2="78" stroke="url(#gold-grad)" strokeWidth="0.8" opacity="0.5" />
                
                <text x="82" y="87" fill="#A8BF9F" fontSize="4.5" textAnchor="middle" fontFamily="sans-serif">HERBAL FORMULA | NET WT. 100g</text>
              </g>
            </g>

            {/* Definitions */}
            <defs>
              <radialGradient id="bg-radial" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#415C33" />
                <stop offset="100%" stopColor="#131413" />
              </radialGradient>
              <linearGradient id="dark-metal" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1E1F1E" />
                <stop offset="30%" stopColor="#2A2C2A" />
                <stop offset="50%" stopColor="#3B3D3B" />
                <stop offset="70%" stopColor="#2A2C2A" />
                <stop offset="100%" stopColor="#1E1F1E" />
              </linearGradient>
              <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D5AC6F" />
                <stop offset="50%" stopColor="#FFE0B2" />
                <stop offset="100%" stopColor="#9E783F" />
              </linearGradient>
            </defs>
          </svg>
        );

      case 'default-shampoo':
        return (
          <svg className="w-full h-full object-contain" viewBox="0 0 400 500" fill="none" xmlns="http://www.w3.org/2000/svg" id="svg-shampoo">
            <rect width="400" height="500" fill="#0E100D" />
            <circle cx="200" cy="230" r="170" fill="#1C211A" opacity="0.6" />

            {/* Majestic water splash details */}
            <path d="M80 320 C110 300, 120 270, 100 230 C80 190, 110 170, 130 180" stroke="#7BA681" strokeWidth="2.5" strokeLinecap="round" opacity="0.3" />
            <path d="M300 280 C330 260, 340 210, 320 180 C300 150, 310 120, 325 110" stroke="#7BA681" strokeWidth="2.5" strokeLinecap="round" opacity="0.3" />
            
            {/* Water beads */}
            <circle cx="115" cy="155" r="5" fill="#7BA681" opacity="0.4" />
            <circle cx="330" cy="140" r="7" fill="#7BA681" opacity="0.4" />
            <circle cx="295" cy="305" r="4" fill="#7BA681" opacity="0.4" />

            {/* Stand / Platform */}
            <ellipse cx="200" cy="440" rx="100" ry="15" fill="#1B1E1A" />
            <ellipse cx="200" cy="444" rx="80" ry="8" fill="#101210" />

            {/* Sleek Black Pump Bottle */}
            <g transform="translate(0, -5)">
              {/* Dispenser Pump */}
              <rect x="188" y="125" width="24" height="20" fill="#151715" rx="3" />
              <path d="M200 125 L200 95" stroke="#444444" strokeWidth="10" strokeLinecap="round" />
              {/* Spout */}
              <path d="M205 92 H170 C155 92, 142 96, 132 105" stroke="#1C1E1C" strokeWidth="11" strokeLinecap="round" />
              <rect x="184" y="145" width="32" height="15" fill="url(#silver-grad)" rx="2" />

              {/* Bottle Body */}
              <path d="M165 160 C165 160, 158 172, 158 190 V405 C158 418, 168 428, 183 428 H217 C232 428, 242 418, 242 405 V190 C242 172, 235 160, 235 160 H165Z" fill="#161816" />
              
              {/* Reflections */}
              <path d="M161 190 V405 C161 414, 167 421, 175 424 V168 C167 172, 161 180, 161 190Z" fill="#282A28" />
              <path d="M232 165 V420" stroke="#FFFFFF" strokeWidth="3.5" opacity="0.12" strokeLinecap="round" />

              {/* Minimalist Matte Black and Silver Label */}
              <g transform="translate(162, 200)">
                <rect x="0" y="0" width="76" height="195" fill="#1F231F" rx="2" />
                <rect x="2" y="2" width="72" height="191" fill="#161916" stroke="#4B564B" strokeWidth="1.2" rx="2" />
                
                {/* Silver botanical branch symbol */}
                <path d="M38 18 C38 18, 30 24, 30 32 C30 38, 38 42, 38 42" stroke="#A8BF9F" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M38 18 C38 18, 46 24, 46 32 C46 38, 38 42, 38 42" stroke="#A8BF9F" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M38 18 V46" stroke="#A8BF9F" strokeWidth="1.5" />
                {/* Small leaves */}
                <path d="M38 25 Q42 22, 45 23" stroke="#A8BF9F" strokeWidth="1" />
                <path d="M38 31 Q34 28, 31 29" stroke="#A8BF9F" strokeWidth="1" />

                <text x="38" y="58" fill="#A8BF9F" fontSize="5.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif" letterSpacing="0.8">HERBAL ELEGANCE</text>
                <text x="38" y="65" fill="#9DAF96" fontSize="4.2" textAnchor="middle" fontFamily="sans-serif" letterSpacing="0.4">Nature's Touch for Healthy Hair</text>

                {/* Big Title: HERBAL NOIR */}
                <text x="38" y="86" fill="#FFFFFF" fontSize="11" fontWeight="extrabold" textAnchor="middle" fontFamily="sans-serif" letterSpacing="0.5">HERBAL</text>
                <text x="38" y="99" fill="#FFFFFF" fontSize="13" fontWeight="extrabold" textAnchor="middle" fontFamily="sans-serif" letterSpacing="1.2">NOIR</text>
                
                <text x="38" y="112" fill="#7BA681" fontSize="5.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">BOTANICAL SHAMPOO</text>
                
                <line x1="12" y1="120" x2="64" y2="120" stroke="#7BA681" strokeWidth="0.8" opacity="0.5" />

                <text x="38" y="130" fill="#DDDDDD" fontSize="4.5" textAnchor="middle" fontFamily="sans-serif">Gentle Daily Cleansing</text>
                <text x="38" y="138" fill="#DDDDDD" fontSize="4.5" textAnchor="middle" fontFamily="sans-serif">Infused with Herbal Extracts</text>
                <text x="38" y="146" fill="#DDDDDD" fontSize="4.5" textAnchor="middle" fontFamily="sans-serif">Sulfate Free Formula</text>
                <text x="38" y="154" fill="#DDDDDD" fontSize="4.5" textAnchor="middle" fontFamily="sans-serif">All Hair Types</text>

                <rect x="18" y="165" width="40" height="12" fill="#1C201C" stroke="#A8BF9F" strokeWidth="0.7" rx="1" />
                <text x="38" y="173" fill="url(#silver-grad)" fontSize="6" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">200 ml e</text>
              </g>
            </g>
          </svg>
        );

      case 'default-hair-serum':
        return (
          <svg className="w-full h-full object-contain" viewBox="0 0 400 500" fill="none" xmlns="http://www.w3.org/2000/svg" id="svg-hair-serum">
            <rect width="400" height="500" fill="#FBF9F6" />
            <circle cx="200" cy="240" r="150" fill="#F3ECE0" opacity="0.6" />

            {/* Lab beaker and crystal details */}
            <circle cx="100" cy="180" r="45" stroke="#DECEB2" strokeWidth="1" strokeDasharray="3 3" />
            <path d="M290 350 L310 390 L340 370 Z" stroke="#DECEB2" strokeWidth="1.2" opacity="0.5" />
            
            {/* Scientific molecules */}
            <circle cx="280" cy="160" r="6" fill="#A4BFA3" />
            <circle cx="310" cy="140" r="8" fill="#A4BFA3" />
            <line x1="285" y1="156" x2="303" y2="144" stroke="#8CA68B" strokeWidth="2" />
            <line x1="310" y1="148" x2="320" y2="180" stroke="#8CA68B" strokeWidth="1" strokeDasharray="2 2" />

            {/* Pedestal base */}
            <ellipse cx="200" cy="425" rx="85" ry="12" fill="#EADFCB" />
            <ellipse cx="200" cy="429" rx="65" ry="6" fill="#D6CCA9" />

            {/* Clear Matte Dropper Bottle */}
            <g transform="translate(0, -15)">
              {/* Golden Cap and Pipette */}
              {/* Glass dropper pipette tip inside bottle top */}
              <rect x="195" y="110" width="10" height="42" fill="url(#liquid-gold)" rx="1" />
              {/* Rubber crown bulb */}
              <path d="M188 110 C188 95, 212 95, 212 110" fill="#1F1B16" />
              <rect x="185" y="108" width="30" height="6" fill="#12100C" rx="1" />
              
              {/* Gold metallic cap collar */}
              <rect x="178" y="114" width="44" height="32" fill="url(#metal-gold)" rx="2" />
              {/* Shading reflect on gold */}
              <rect x="187" y="114" width="8" height="32" fill="#FFE0B2" opacity="0.5" />
              <rect x="206" y="114" width="5" height="32" fill="#8D6228" opacity="0.4" />

              {/* Frosty Glass Bottle Body */}
              <path d="M162 146 H238 C244 146, 248 152, 248 160 V380 C248 395, 235 405, 220 405 H180 C165 405, 152 395, 152 380 V160 C152 152, 156 146, 162 146Z" fill="url(#frosty-grad)" stroke="#EDE5D7" strokeWidth="2" />
              
              {/* Liquid Level representation */}
              <path d="M154 185 V380 C154 391, 164 401, 180 401 H220 C236 401, 246 391, 246 380 V185 Z" fill="#FFFBF5" opacity="0.8" />
              
              {/* Glass sheen */}
              <path d="M155 165 V380" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.8" />

              {/* Professional Scientific Label */}
              <g transform="translate(157, 180)">
                <rect x="0" y="0" width="86" height="195" fill="#FFFFFF" rx="2" />
                <rect x="2" y="2" width="82" height="191" fill="#FFFDF9" stroke="#E3DEC8" strokeWidth="1" rx="2" />
                
                <text x="43" y="15" fill="#2E4A28" fontSize="4" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif" letterSpacing="0.8">CLINICAL FORMULATIONS</text>
                <line x1="15" y1="20" x2="71" y2="20" stroke="#A4BFA3" strokeWidth="0.8" />

                <text x="43" y="34" fill="#131513" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif" letterSpacing="0.3">HERBAL</text>
                <text x="43" y="44" fill="#131513" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif" letterSpacing="0.5">ELEGANCE</text>
                
                {/* Botanical sketch leaf */}
                <path d="M43 49 C46 49, 48 55, 43 59 C38 55, 40 49, 43 49Z" fill="#A4BFA3" opacity="0.8" />

                {/* Compound formula */}
                <rect x="6" y="65" width="74" height="60" fill="#F8F6F1" rx="1.5" stroke="#E6E0D2" strokeWidth="0.8" />
                <text x="43" y="78" fill="#121312" fontSize="7.5" fontWeight="extrabold" textAnchor="middle" fontFamily="sans-serif">Niacinamide 10%</text>
                <text x="43" y="90" fill="#121312" fontSize="7.5" fontWeight="extrabold" textAnchor="middle" fontFamily="sans-serif">+ Zinc 1%</text>
                
                <text x="43" y="103" fill="#6E5E44" fontSize="4.5" textAnchor="middle" fontFamily="sans-serif" fontWeight="bold" letterSpacing="0.2">HIGH STRENGTH SCALP CARE</text>
                <text x="43" y="112" fill="#6E5E44" fontSize="4.2" textAnchor="middle" fontFamily="sans-serif">OIL CONTROL SERUM</text>

                {/* Ingredients snippet */}
                <text x="12" y="140" fill="#444444" fontSize="3.8" fontFamily="sans-serif">✓ Controls Sebum Production</text>
                <text x="12" y="147" fill="#444444" fontSize="3.8" fontFamily="sans-serif">✓ Strengthens head epidermis</text>
                <text x="12" y="154" fill="#444444" fontSize="3.8" fontFamily="sans-serif">✓ Supports Hair volume</text>

                <path d="M15 164 H71" stroke="#E3DEC8" strokeWidth="0.8" />

                <text x="43" y="178" fill="#111111" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">100ml e 3.38 fl. oz.</text>
              </g>
            </g>

            {/* Definitions */}
            <defs>
              <linearGradient id="metal-gold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#9B733B" />
                <stop offset="25%" stopColor="#D8AC64" />
                <stop offset="50%" stopColor="#FFE0B2" />
                <stop offset="75%" stopColor="#D8AC64" />
                <stop offset="100%" stopColor="#9B733B" />
              </linearGradient>
              <linearGradient id="liquid-gold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFF" opacity="0.3" />
                <stop offset="100%" stopColor="#FFEBB2" opacity="0.6" />
              </linearGradient>
              <linearGradient id="frosty-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" opacity="0.9" />
                <stop offset="35%" stopColor="#F9F6F0" opacity="0.5" />
                <stop offset="100%" stopColor="#EDE6D7" opacity="0.8" />
              </linearGradient>
            </defs>
          </svg>
        );

      case 'default-hero':
        return (
          <svg className="w-full h-full min-h-[420px] object-cover" viewBox="0 0 1200 480" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="1200" height="480" fill="#F4F6F3" />
            <circle cx="950" cy="240" r="320" fill="#E5EDE0" opacity="0.7" />
            <circle cx="1020" cy="180" r="220" fill="#D3E2CC" opacity="0.5" />

            {/* Subtle nature details in background */}
            <path d="M400 0 C400 100, 480 150, 420 280 C360 410, 480 480, 500 480" stroke="#DCE4DA" strokeWidth="4" />
            <path d="M100 480 Q100 240, 300 120" stroke="#DCE4DA" strokeWidth="3" strokeDasharray="6 6" />

            {/* Beautiful organic leaves on the right */}
            <g transform="translate(850, 60) scale(1.6)" opacity="0.85">
              <path d="M0 80 Q60 10, 160 0 Q100 90, 0 80" fill="#5A7452" />
              <path d="M10 75 Q70 25, 150 10" stroke="#7BA273" strokeWidth="1.5" />
              <path d="M0 80 Q-40 40, -100 60 Q-50 95, 0 80" fill="#729169" />
              <path d="M-10 77 Q-45 50, -90 65" stroke="#90BA86" strokeWidth="1.5" />
            </g>

            <g transform="translate(1000, 260) scale(1.2)" opacity="0.75">
              <path d="M0 60 Q40 10, 100 0 Q70 70, 0 60" fill="#41563B" />
              <path d="M-10 58 Q-40 30, -80 45" stroke="#5A7452" strokeWidth="1.5" />
            </g>

            {/* Big floating text placeholder indicator */}
            <rect x="50" y="360" width="350" height="46" fill="#151E14" rx="6" />
            <text x="225" y="388" fill="#FFFDF9" fontSize="14" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif" letterSpacing="0.5">🌿 INTERACTIVE EXPERIMENTAL STORE</text>
          </svg>
        );

      case 'default-marketing':
        return (
          <div className="w-full h-full min-h-[220px] bg-gradient-to-r from-emerald-950 via-emerald-900 to-stone-900 text-white flex flex-col md:flex-row items-center justify-between p-10 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500 rounded-full filter blur-3xl opacity-10"></div>
            <div className="z-10 space-y-2 max-w-lg">
              <span className="text-emerald-400 font-mono text-xs uppercase tracking-wider">Monsonal Wellness Care Promo</span>
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">Flat 20% Off on Full Hair Restoration Combo</h3>
              <p className="text-stone-300 text-sm">Grab our limited-run botanical selection matching premium scalp therapy and herbal strength. Coupon code is auto-applied!</p>
            </div>
            <div className="z-10 mt-6 md:mt-0 flex flex-col items-center">
              <div className="text-center font-mono py-2 px-4 border border-emerald-500 bg-emerald-950/50 rounded-lg text-emerald-400 text-lg font-bold tracking-widest animate-pulse">
                HERBAL20
              </div>
              <span className="text-xs text-stone-400 mt-2">Replace this offer banner anytime!</span>
            </div>
          </div>
        );

      case 'default-gal-1':
        return (
          <div className="w-full h-64 bg-stone-100 flex flex-col items-center justify-center border border-stone-200 rounded-2xl p-4 text-center">
            <Upload className="w-8 h-8 text-emerald-700/60 mb-2" />
            <h4 className="font-semibold text-stone-800 text-sm">Organically Sourced Herbs</h4>
            <p className="text-xs text-stone-500 mt-1">Grown in rich soils mapping traditional wellness.</p>
          </div>
        );
      case 'default-gal-2':
        return (
          <div className="w-full h-64 bg-stone-100 flex flex-col items-center justify-center border border-stone-200 rounded-2xl p-4 text-center">
            <Upload className="w-8 h-8 text-emerald-700/60 mb-2" />
            <h4 className="font-semibold text-stone-800 text-sm">Cruelty-Free Process</h4>
            <p className="text-xs text-stone-500 mt-1">100% plant active bases without animal tests.</p>
          </div>
        );
      case 'default-gal-3':
        return (
          <div className="w-full h-64 bg-stone-100 flex flex-col items-center justify-center border border-stone-200 rounded-2xl p-4 text-center">
            <Upload className="w-8 h-8 text-emerald-700/60 mb-2" />
            <h4 className="font-semibold text-stone-800 text-sm">Real Results for Customers</h4>
            <p className="text-xs text-stone-500 mt-1">Formulated by hair dermatologists.</p>
          </div>
        );

      default:
        return (
          <div className="w-full h-full flex items-center justify-center bg-stone-200 text-stone-500">
            <ImageIcon className="w-12 h-12" />
          </div>
        );
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={triggerSelect}
      className={`relative group overflow-hidden select-none transition-all duration-300 ${className} ${
        editable ? 'cursor-pointer hover:ring-2 hover:ring-emerald-700' : ''
      } ${isDragOver ? 'ring-4 ring-emerald-500 scale-[0.98]' : ''}`}
    >
      {isDefault ? (
        renderDefaultSvg()
      ) : (
        <img
          src={imageKey}
          alt={alt}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
      )}

      {editable && (
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white">
          <Upload className="w-8 h-8 text-emerald-400 mb-1" />
          <span className="text-xs font-medium px-2 py-1 bg-emerald-950/80 rounded">
            Drop or click to replace
          </span>
          <span className="text-[10px] text-stone-300 mt-1">JPG, PNG, WEBP</span>
        </div>
      )}

      {editable && (
        <input
          ref={fileInputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.webp"
          className="hidden"
          onChange={handleFileChange}
        />
      )}
    </div>
  );
};
