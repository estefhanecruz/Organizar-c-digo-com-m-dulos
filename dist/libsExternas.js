import * as dotenv from "dotenv";
const result = dotenv.config();
if (result.error) {
    throw result.error;
}
console.log(result.parsed);
//# sourceMappingURL=libsExternas.js.map