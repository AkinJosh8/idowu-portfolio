const sharp = require('sharp')
const path = require('path')
const fs = require('fs')

const imageDirectory = path.join(
  process.cwd(),
  'public',
  'images',
  'projects'
)

const images = [
  'chukks-kitchen.png',
  'isty-world.png',
  'abdullah-portfolio.png',
  'traksend.png',
  'akj-weather.png',
]

async function optimizeImages() {
  for (const image of images) {
    const inputPath = path.join(imageDirectory, image)
    const outputPath = path.join(
      imageDirectory,
      image.replace('.png', '.webp')
    )

    if (!fs.existsSync(inputPath)) {
      console.log(`Skipped: ${image} (file not found)`)
      continue
    }

    await sharp(inputPath)
      .resize({
        width: 900,
        withoutEnlargement: true,
      })
      .webp({ quality: 82 })
      .toFile(outputPath)

    const originalSize = (
      fs.statSync(inputPath).size / 1024
    ).toFixed(1)

    const optimizedSize = (
      fs.statSync(outputPath).size / 1024
    ).toFixed(1)

    console.log(
      `${image}: ${originalSize} KB → ${optimizedSize} KB`
    )
  }

  console.log('\nImage optimisation complete.')
}

optimizeImages().catch(console.error)
