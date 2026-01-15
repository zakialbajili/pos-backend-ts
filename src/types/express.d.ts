// import { z } from 'zod'

// declare global {
//   namespace Express {
//     interface Request {
//       validatedBody?: unknown
//     }
//   }
// }

// export {}

import 'express-serve-static-core'

declare module 'express-serve-static-core' {
  interface Request {
    validatedBody?: unknown
  }
}
