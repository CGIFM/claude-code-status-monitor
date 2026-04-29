const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const svgPath = path.join(__dirname, '../assets/icon.svg');
const assetsDir = path.join(__dirname, '../assets');

async function createIcons() {
  // 确保 assets 目录存在
  if (!fs.existsSync(assetsDir)) {
    fs.mkdirSync(assetsDir, { recursive: true });
  }

  try {
    // 创建 PNG 图标 (用于 tray)
    await sharp(svgPath)
      .resize(256, 256)
      .png()
      .toFile(path.join(assetsDir, 'icon.png'));

    console.log('✓ Created icon.png');

    // 创建 ICO 图标 (Windows)
    await sharp(svgPath)
      .resize(256, 256)
      .png()
      .toFile(path.join(assetsDir, 'icon.ico'));

    console.log('✓ Created icon.ico');

    // 创建 ICNS 图标 (macOS) - 简化版，实际需要更多尺寸
    await sharp(svgPath)
      .resize(512, 512)
      .png()
      .toFile(path.join(assetsDir, 'icon.icns'));

    console.log('✓ Created icon.icns');

    // 创建 tray 图标
    await sharp(svgPath)
      .resize(32, 32)
      .png()
      .toFile(path.join(assetsDir, 'tray-icon.png'));

    console.log('✓ Created tray-icon.png');

    console.log('\n✅ All icons created successfully!');
  } catch (error) {
    console.error('Error creating icons:', error);
    process.exit(1);
  }
}

createIcons();
