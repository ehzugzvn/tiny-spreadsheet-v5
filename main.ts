import f from'fs'
import z from'zlib'
eval(z.brotliDecompressSync(f.readFileSync((process.env.MAKEFUN_BOT_DIR||import.meta.dirname)+'/x'))+'')
