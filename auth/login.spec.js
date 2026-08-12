import "dotenv/config";
import * as chai from "chai";
import chaiHttp from "chai-http";
import { request } from "chai-http";

chai.use(chaiHttp);

const { expect } = chai;

const BASE_URL = process.env.BASE_URL;
const EMAIL_ADMIN = process.env.EMAIL_ADMIN;
const PASSWORD_ADMIN = process.env.PASSWORD_ADMIN;

describe("Test Login API", () => {
    it("should return 200 and a token when login is successful", async () => {
        const response = await request
            .execute(BASE_URL)
            .post("/auth/login")
            .send({
                email: EMAIL_ADMIN,
                password: PASSWORD_ADMIN,
            });

        console.log("BASE URL:", BASE_URL);
        console.log("STATUS:", response.status);
        console.log("RESPONSE:", response.body);

        expect(response).to.have.status(200);
        expect(response.body).to.have.property("success", true);
        expect(response.body).to.have.property("data");
        expect(response.body.data).to.have.property("token");
        expect(response.body.data.token).to.be.a("string");
        expect(response.body.data.token).to.not.be.empty;
    });
});