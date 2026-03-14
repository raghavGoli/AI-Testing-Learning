# RICEPOT — API Test Case Document
## Restful Booker — https://restful-booker.herokuapp.com

---

## Document Header

| Field               | Value                                           |
|---------------------|-------------------------------------------------|
| **Project Name**    | Restful Booker                                  |
| **Module Name**     | API MODULE                                      |
| **Created By**      | Venkata Goli                                    |
| **Created Date**    | 2025-03-14                                      |
| **Peer Review By**  | —                                               |
| **Peer Reviewed Date** | —                                            |

---

## R — Role

> Adopt the role of an **Expert API QA Automation Engineer** with deep expertise in REST API testing, Postman scripting, Newman automation, and BDD test design.

---

## I — Instructions

1. Explore the API documentation at **https://restful-booker.herokuapp.com/apidoc/index.html**
2. Identify all API endpoints and HTTP methods available
3. Develop test scenarios for **Happy Path** and **Sad Path** for every endpoint
4. Create production-level test cases covering successful and unsuccessful API calls
5. Include Postman test scripts (`pm.test`) for every test case
6. Provide cURL commands for each test case
7. Cover edge cases: boundary values, invalid data types, missing fields, authentication failures
8. Group test cases by scenario with TID (Test ID) numbering consistent with the template

---

## C — Context

### API Overview

| Property         | Detail                                           |
|------------------|--------------------------------------------------|
| **Base URL**     | `https://restful-booker.herokuapp.com`           |
| **Auth Type**    | Token-based (`Cookie: token=<value>`) / Basic Auth |
| **Content-Type** | `application/json`                               |
| **Accept**       | `application/json`                               |
| **Docs URL**     | https://restful-booker.herokuapp.com/apidoc/index.html |

### API Endpoints Matrix

| Endpoint            | GET | POST | PUT | PATCH | DELETE | Auth Required |
|---------------------|:---:|:----:|:---:|:-----:|:------:|:-------------:|
| `/ping`             | ✅  |      |     |       |        | ❌            |
| `/auth`             |     | ✅   |     |       |        | ❌            |
| `/booking`          | ✅  | ✅   |     |       |        | ❌ / ✅       |
| `/booking/{id}`     | ✅  |      | ✅  | ✅    | ✅     | ✅            |

---

## E — Example

```
Happy Path — Create Booking
  Given: Valid booking payload with all required fields
  When:  POST /booking is called
  Then:  Status 200 is returned with bookingid in response

Sad Path — Create Booking with Missing Mandatory Field
  Given: Booking payload with firstname removed
  When:  POST /booking is called
  Then:  Status 400/500 is returned with error message
```

---

## P — Parameters

- All 6 API operations must be covered: Ping, Auth (Token), GET All, GET Single, POST, PUT, PATCH, DELETE
- Test cases must include **positive**, **negative**, **boundary**, **edge case**, and **security** scenarios
- Postman `pm.test()` scripting must be included per test case
- cURL commands must be production-ready and executable
- Priority levels: **P0** (Critical), **P1** (High), **P2** (Medium)
- `Is Automated` defaults to `No` unless specified

---

## O — Output

> The output below is the complete test case suite structured per the standard template:  
> **Scenario TID | TestCase Description | PreCondition | Test Steps | Expected Result | Actual Result | Status | Priority | Is Automated**

---

## T — Tone

> Technical and precise — only test cases, Postman scripts, and cURL commands. No informal language.

---
---

# TEST CASE SUITE

---

## 📋 MAIN — Test Scenario Summary

| Scenario TID | Test Scenario Description              | Priority | No. of Test Cases | Linked Document    | Executed QA Name | Misc (Comments) |
|:------------:|----------------------------------------|:--------:|:-----------------:|--------------------|:----------------:|-----------------|
| TS-01        | Ping Health Check                      | P0       | 5                 | API Doc / Test Plan | —               | —               |
| TS-02        | Create Auth Token                      | P0       | 8                 | API Doc / Test Plan | —               | —               |
| TS-03        | Get All Bookings                       | P1       | 7                 | API Doc / Test Plan | —               | —               |
| TS-04        | Get Single Booking                     | P0       | 7                 | API Doc / Test Plan | —               | —               |
| TS-05        | Create Booking (POST)                  | P0       | 14                | API Doc / Test Plan | —               | —               |
| TS-06        | Full Update Booking (PUT)              | P1       | 8                 | API Doc / Test Plan | —               | —               |
| TS-07        | Partial Update Booking (PATCH)         | P0       | 7                 | API Doc / Test Plan | —               | —               |
| TS-08        | Delete Booking                         | P0       | 5                 | API Doc / Test Plan | —               | —               |
| TS-09        | Integration Scenarios (End-to-End)     | P0       | 6                 | API Doc / Test Plan | —               | —               |

---
---

## TS-01 — Ping Health Check

> **Endpoint:** `GET /ping`  
> **Base URL:** `https://restful-booker.herokuapp.com/ping`  
> **Auth Required:** No

| Scenario TID | TestCase Description | PreCondition | Test Steps | Expected Result | Actual Result | Status | Priority | Is Automated |
|:---:|---|---|---|---|:---:|:---:|:---:|:---:|
| TC-01-01 | Verify that a GET request to `/ping` returns status code **201** | Postman installed; API server is reachable | 1. Open Postman<br>2. Create new GET request: `https://restful-booker.herokuapp.com/ping`<br>3. Click Send<br>4. Verify status code in Response tab<br>**Postman Script:**<br>`pm.test("Status code is 201", function () { pm.response.to.have.status(201); });` | Status code must be **201** | — | — | P0 | No |
| TC-01-02 | Verify that the response body string equals **"Created"** for ping health check | Postman installed; API server is reachable | 1. Open Postman<br>2. Send GET `https://restful-booker.herokuapp.com/ping`<br>3. Verify response body text<br>**Postman Script:**<br>`pm.test("Body matches string", function () { pm.expect(pm.response.text()).to.include("Created"); });` | Response body must contain **"Created"** | — | — | P0 | No |
| TC-01-03 | Verify that the response contains both status **201** and body **"Created"** | Postman installed; API server is reachable | 1. Open Postman<br>2. Send GET `https://restful-booker.herokuapp.com/ping`<br>3. Run combined assertions<br>**Postman Script:**<br>`pm.test("Status is 201", function () { pm.response.to.have.status(201); }); pm.test("Body is Created", function () { pm.expect(pm.response.text()).to.include("Created"); }); pm.test("Content-Type present", function () { pm.response.to.have.header("Content-Type"); });` | Status 201, body "Created", Content-Type header present | — | — | P0 | No |
| TC-01-04 | Verify that the **Content-Type** response header is present for `/ping` | Postman installed | 1. Open Postman<br>2. Send GET `https://restful-booker.herokuapp.com/ping`<br>3. Check Headers tab<br>**Postman Script:**<br>`pm.test("Content-Type is present", function () { pm.response.to.have.header("Content-Type"); });` | Content-Type header must be present | — | — | P1 | No |
| TC-01-05 | Verify that the response time for `/ping` is **less than 2000ms** | Postman installed | 1. Open Postman<br>2. Send GET `https://restful-booker.herokuapp.com/ping`<br>3. Observe response time<br>**Postman Script:**<br>`pm.test("Response time is less than 2000ms", function () { pm.expect(pm.response.responseTime).to.be.below(2000); });` | Response time must be < 2000ms | — | — | P1 | No |

**cURL Reference:**
```bash
curl -i https://restful-booker.herokuapp.com/ping
```

---
---

## TS-02 — Create Auth Token

> **Endpoint:** `POST /auth`  
> **Base URL:** `https://restful-booker.herokuapp.com/auth`  
> **Auth Required:** No (credentials in request body)

| Scenario TID | TestCase Description | PreCondition | Test Steps | Expected Result | Actual Result | Status | Priority | Is Automated |
|:---:|---|---|---|---|:---:|:---:|:---:|:---:|
| TC-02-01 | Verify that with **valid username and password**, an alphanumeric token is generated | Postman installed; valid credentials known | 1. Open Postman<br>2. Create POST `https://restful-booker.herokuapp.com/auth`<br>3. Set Body (raw JSON): `{"username":"admin","password":"password123"}`<br>4. Send and verify response<br>**Postman Script:**<br>`pm.test("Status is 200", function () { pm.response.to.have.status(200); }); pm.test("Token is present", function () { var jsonData = pm.response.json(); pm.expect(jsonData.token).to.be.a("string").and.not.empty; });` | Status 200; `token` field is a non-empty alphanumeric string | — | — | P0 | No |
| TC-02-02 | Verify that with **no username and password**, token is **not** generated and reason is returned | Postman installed | 1. Open Postman<br>2. POST `/auth` with body: `{"username":"","password":""}`<br>3. Send and verify<br>**Postman Script:**<br>`pm.test("Bad credentials reason returned", function () { var jsonData = pm.response.json(); pm.expect(jsonData.reason).to.eql("Bad credentials"); });` | Response body: `{"reason":"Bad credentials"}` | — | — | P0 | No |
| TC-02-03 | Verify that with **invalid username** (numeric `-1`), token is not generated | Postman installed | 1. POST `/auth` with `{"username":-1,"password":"password123"}`<br>2. Send and verify reason<br>**Postman Script:**<br>`pm.test("Bad credentials", function () { pm.expect(pm.response.json().reason).to.eql("Bad credentials"); });` | `{"reason":"Bad credentials"}` | — | — | P0 | No |
| TC-02-04 | Verify that with **special characters** as credentials (`!@#$%^%$`), token is not generated | Postman installed | 1. POST `/auth` with `{"username":"!@#$%^%$","password":"!@#$%^%$"}`<br>2. Send and verify | `{"reason":"Bad credentials"}` | — | — | P1 | No |
| TC-02-05 | Verify that with **alphanumeric** username (`pramod123`), token is not generated | Postman installed | 1. POST `/auth` with `{"username":"pramod123","password":"pramod123"}`<br>2. Send and verify | `{"reason":"Bad credentials"}` | — | — | P1 | No |
| TC-02-06 | Verify that with **blank/null** payload `{}`, token is not generated | Postman installed | 1. POST `/auth` with empty body `{}`<br>2. Send and verify | `{"reason":"Bad credentials"}` or HTTP 400 | — | — | P1 | No |
| TC-02-07 | Verify that with **Arabic language characters** as credentials, token is not generated | Postman installed | 1. POST `/auth` with `{"username":"وتتحمّل","password":"والكوري"}`<br>2. Send and verify | `{"reason":"Bad credentials"}` | — | — | P2 | No |
| TC-02-08 | Verify that with **extremely long credentials** (50+ chars), token is not generated | Postman installed | 1. POST `/auth` with `{"username":"98765432345678987654345678","password":"98765432345678987654345678"}`<br>2. Send and verify | `{"reason":"Bad credentials"}` or HTTP 400 | — | — | P2 | No |

**cURL Reference:**
```bash
# Happy Path
curl -X POST https://restful-booker.herokuapp.com/auth \
  -H 'Content-Type: application/json' \
  -d '{"username":"admin","password":"password123"}'

# Sad Path — Invalid Credentials
curl -X POST https://restful-booker.herokuapp.com/auth \
  -H 'Content-Type: application/json' \
  -d '{"username":"wrong","password":"wrong"}'
```

---
---

## TS-03 — Get All Bookings

> **Endpoint:** `GET /booking`  
> **Base URL:** `https://restful-booker.herokuapp.com/booking`  
> **Auth Required:** No

| Scenario TID | TestCase Description | PreCondition | Test Steps | Expected Result | Actual Result | Status | Priority | Is Automated |
|:---:|---|---|---|---|:---:|:---:|:---:|:---:|
| TC-03-01 | Verify that a GET request to `/booking` returns **status code 200** | Postman installed; at least one booking exists | 1. Open Postman<br>2. GET `https://restful-booker.herokuapp.com/booking`<br>3. Click Send<br>**Postman Script:**<br>`pm.test("Status code is 200", function () { pm.response.to.have.status(200); });` | Status 200 | — | — | P0 | No |
| TC-03-02 | Verify that the response body contains a list with `bookingid` key for each record | Postman installed; bookings exist | 1. GET `/booking`<br>2. Verify response body<br>**Postman Script:**<br>`pm.test("Body contains bookingid", function () { pm.expect(pm.response.text()).to.include("bookingid"); });` | Response is a JSON array; each item contains `bookingid` | — | — | P0 | No |
| TC-03-03 | Verify that GET `/booking` filtered by **valid firstname and lastname** returns matching IDs | Booking with `firstname=Jim`, `lastname=Brown` exists | 1. GET `https://restful-booker.herokuapp.com/booking?firstname=Jim&lastname=Brown`<br>2. Verify response<br>**Postman Script:**<br>`pm.test("Filter returns results", function () { var jsonData = pm.response.json(); pm.expect(jsonData.length).to.be.above(0); });` | Array with at least one `bookingid`; status 200 | — | — | P1 | No |
| TC-03-04 | Verify that GET `/booking` filtered by **valid checkin date** returns correct bookings | Bookings with checkin `2018-01-01` exist | 1. GET `/booking?checkin=2018-01-01`<br>2. Verify response contains matching results | Status 200; array with matching booking IDs | — | — | P1 | No |
| TC-03-05 | Verify that GET `/booking` filtered by **non-existent name** returns an **empty array** | No booking with `firstname=ZZZ` exists | 1. GET `/booking?firstname=ZZZ&lastname=ZZZ`<br>2. Verify response<br>**Postman Script:**<br>`pm.test("Empty array returned", function () { var jsonData = pm.response.json(); pm.expect(jsonData).to.be.an("array").that.is.empty; });` | Status 200; empty array `[]` | — | — | P1 | No |
| TC-03-06 | Verify that response time for GET All Bookings is **less than 2000ms** | Postman installed | 1. GET `/booking`<br>2. Check response time<br>**Postman Script:**<br>`pm.test("Response time < 2000ms", function () { pm.expect(pm.response.responseTime).to.be.below(2000); });` | Response time < 2000ms | — | — | P1 | No |
| TC-03-07 | Verify that **Content-Type** header is present in GET All Bookings response | Postman installed | 1. GET `/booking`<br>2. Check Headers tab<br>**Postman Script:**<br>`pm.test("Content-Type present", function () { pm.response.to.have.header("Content-Type"); });` | `Content-Type` header is present | — | — | P2 | No |

**cURL Reference:**
```bash
# Get All Bookings
curl -i https://restful-booker.herokuapp.com/booking

# With Filters
curl -i 'https://restful-booker.herokuapp.com/booking?firstname=Jim&lastname=Brown'
curl -i 'https://restful-booker.herokuapp.com/booking?checkin=2018-01-01'
```

---
---

## TS-04 — Get Single Booking

> **Endpoint:** `GET /booking/{id}`  
> **Base URL:** `https://restful-booker.herokuapp.com/booking/{id}`  
> **Auth Required:** No

| Scenario TID | TestCase Description | PreCondition | Test Steps | Expected Result | Actual Result | Status | Priority | Is Automated |
|:---:|---|---|---|---|:---:|:---:|:---:|:---:|
| TC-04-01 | Verify that a GET request with a **valid booking ID** returns status code **200** | A booking with known ID exists | 1. Open Postman<br>2. GET `https://restful-booker.herokuapp.com/booking/{id}` (replace `{id}` with valid ID)<br>3. Click Send<br>**Postman Script:**<br>`pm.test("Status code is 200", function () { pm.response.to.have.status(200); });` | Status 200 | — | — | P0 | No |
| TC-04-02 | Verify the **JSON response body** for GET Single Booking contains all required fields | Valid booking ID exists | 1. GET `/booking/{id}`<br>2. Verify all keys in response body<br>**Postman Script:**<br>`pm.test("Response has all keys", function () { var d = pm.response.json(); pm.expect(d).to.have.all.keys("firstname","lastname","totalprice","depositpaid","bookingdates","additionalneeds"); });` | Response contains: `firstname`, `lastname`, `totalprice`, `depositpaid`, `bookingdates`, `additionalneeds` | — | — | P0 | No |
| TC-04-03 | Verify that `bookingdates` object contains both **checkin** and **checkout** fields | Valid booking ID exists | 1. GET `/booking/{id}`<br>2. Verify `bookingdates` object<br>**Postman Script:**<br>`pm.test("Booking dates present", function () { var d = pm.response.json(); pm.expect(d.bookingdates).to.have.all.keys("checkin","checkout"); });` | `bookingdates.checkin` and `bookingdates.checkout` both present | — | — | P0 | No |
| TC-04-04 | Verify that a GET request with a **non-existent booking ID** returns status **404** | Booking with that ID does not exist | 1. GET `/booking/999999`<br>2. Verify status code<br>**Postman Script:**<br>`pm.test("Status code is 404", function () { pm.response.to.have.status(404); });` | Status 404 | — | — | P0 | No |
| TC-04-05 | Verify that a GET request with a **string as booking ID** returns status **404** | — | 1. GET `/booking/abc`<br>2. Verify response<br>**Postman Script:**<br>`pm.test("Status code is 404", function () { pm.response.to.have.status(404); });` | Status 404 or 400 | — | — | P1 | No |
| TC-04-06 | Verify that a GET request with a **negative integer** as booking ID returns status **404** | — | 1. GET `/booking/-1`<br>2. Verify response | Status 404 or 400 | — | — | P1 | No |
| TC-04-07 | Verify that response time for GET Single Booking is **less than 2000ms** | Valid booking ID exists | 1. GET `/booking/{id}`<br>2. Check response time<br>**Postman Script:**<br>`pm.test("Response time < 2000ms", function () { pm.expect(pm.response.responseTime).to.be.below(2000); });` | Response time < 2000ms | — | — | P1 | No |

**cURL Reference:**
```bash
# Valid ID
curl -i https://restful-booker.herokuapp.com/booking/1

# Invalid ID
curl -i https://restful-booker.herokuapp.com/booking/999999
```

---
---

## TS-05 — Create Booking (POST)

> **Endpoint:** `POST /booking`  
> **Base URL:** `https://restful-booker.herokuapp.com/booking`  
> **Auth Required:** No

**Valid Payload:**
```json
{
  "firstname": "Jim",
  "lastname": "Brown",
  "totalprice": 111,
  "depositpaid": true,
  "bookingdates": {
    "checkin": "2018-01-01",
    "checkout": "2019-01-01"
  },
  "additionalneeds": "Breakfast"
}
```

| Scenario TID | TestCase Description | PreCondition | Test Steps | Expected Result | Actual Result | Status | Priority | Is Automated |
|:---:|---|---|---|---|:---:|:---:|:---:|:---:|
| TC-05-01 | Verify that with a **valid payload**, a new booking is created and **bookingid is generated** | Postman installed | 1. POST `/booking` with valid JSON payload<br>2. Click Send<br>**Postman Script:**<br>`pm.test("Booking ID generated", function () { var d = pm.response.json(); pm.expect(d.bookingid).to.be.a("number").and.above(0); });` | Status 200; response contains non-null `bookingid` | — | — | P0 | No |
| TC-05-02 | Verify the **full JSON response body** for a successful POST contains all expected fields | Postman installed | 1. POST `/booking` with valid payload<br>2. Verify response body structure<br>**Postman Script:**<br>`pm.test("Response has bookingid and booking", function () { var d = pm.response.json(); pm.expect(d).to.have.all.keys("bookingid","booking"); pm.expect(d.booking).to.have.all.keys("firstname","lastname","totalprice","depositpaid","bookingdates","additionalneeds"); });` | Response: `bookingid` + `booking` with all sub-fields | — | — | P0 | No |
| TC-05-03 | Verify status code is **200** for a successful POST request | Postman installed | 1. POST `/booking` with valid payload<br>**Postman Script:**<br>`pm.test("Status code is 200", function () { pm.response.to.have.status(200); });` | Status 200 | — | — | P0 | No |
| TC-05-04 | Verify that **firstname returned in response** matches the firstname sent in request | Postman installed | 1. POST `/booking` with `firstname: "Jim"`<br>2. Verify response `booking.firstname`<br>**Postman Script:**<br>`pm.test("Firstname matches", function () { pm.expect(pm.response.json().booking.firstname).to.eql("Jim"); });` | `booking.firstname === "Jim"` | — | — | P0 | No |
| TC-05-05 | Verify that POST with **`firstname` missing** does not create a booking | Postman installed | 1. POST `/booking` with `firstname` key removed from payload<br>2. Send and verify<br>**Postman Script:**<br>`pm.test("Error on missing firstname", function () { pm.expect(pm.response.code).to.be.oneOf([400, 500]); });` | Status 400 or 500; booking ID not generated | — | — | P0 | No |
| TC-05-06 | Verify that POST with **`lastname` missing** does not create a booking | Postman installed | 1. POST `/booking` with `lastname` key removed<br>2. Send and verify | Status 400 or 500; booking ID not generated | — | — | P0 | No |
| TC-05-07 | Verify that POST with **only 4 out of 8 fields** returns an error | Postman installed | 1. POST `/booking` with only `firstname`, `lastname`, `totalprice`, `depositpaid`<br>2. Send<br>**Postman Script:**<br>`pm.test("Status code is 500 for partial payload", function () { pm.response.to.have.status(500); });` | Status 500 | — | — | P1 | No |
| TC-05-08 | Verify that POST with **invalid date format** (`31/2/23`) for checkin does not create a booking | Postman installed | 1. POST `/booking` with `"checkin": "31/2/23"`<br>2. Send and verify | Status 400 or 500 | — | — | P1 | No |
| TC-05-09 | Verify that POST with **special characters** in `firstname` (`$$$`) does not create a booking | Postman installed | 1. POST `/booking` with `"firstname": "$$$"`<br>2. Send and verify | Status 400 or 500; booking ID not generated | — | — | P1 | No |
| TC-05-10 | Verify that POST with **numeric value** for `firstname` (`123`) does not create a booking | Postman installed | 1. POST `/booking` with `"firstname": 123`<br>2. Send and verify | Status 400 or 500; booking ID not generated | — | — | P1 | No |
| TC-05-11 | Verify that POST with an **extremely long firstname** (50+ chars) is handled | Postman installed | 1. POST `/booking` with `"firstname": "dasdasdasdasdasdase2eeedasdasdad"`<br>2. Send and verify | Status 200 (accepted) or 400 (rejected) per implementation | — | — | P2 | No |
| TC-05-12 | Verify that POST with **Arabic / Chinese characters** in firstname is handled | Postman installed | 1. POST `/booking` with `"firstname": "وتتحمّل"` or `"firstname": "𡨸漢"`<br>2. Send and verify | Status 200 (accepted) or 400 per implementation | — | — | P2 | No |
| TC-05-13 | Verify that POST with **`depositpaid: false`** still creates a booking successfully | Postman installed | 1. POST `/booking` with `"depositpaid": false`<br>2. Send and verify<br>**Postman Script:**<br>`pm.test("Deposit false accepted", function () { pm.response.to.have.status(200); pm.expect(pm.response.json().booking.depositpaid).to.be.false; });` | Status 200; `depositpaid` returns `false` in response | — | — | P1 | No |
| TC-05-14 | Verify that response time for POST `/booking` is **less than 2000ms** | Postman installed | 1. POST `/booking` with valid payload<br>2. Check response time<br>**Postman Script:**<br>`pm.test("Response time < 2000ms", function () { pm.expect(pm.response.responseTime).to.be.below(2000); });` | Response time < 2000ms | — | — | P1 | No |

**cURL Reference:**
```bash
# Happy Path
curl -X POST https://restful-booker.herokuapp.com/booking \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -d '{
    "firstname": "Jim",
    "lastname": "Brown",
    "totalprice": 111,
    "depositpaid": true,
    "bookingdates": {
      "checkin": "2018-01-01",
      "checkout": "2019-01-01"
    },
    "additionalneeds": "Breakfast"
  }'

# Sad Path — Missing firstname
curl -X POST https://restful-booker.herokuapp.com/booking \
  -H 'Content-Type: application/json' \
  -d '{
    "lastname": "Brown",
    "totalprice": 111,
    "depositpaid": true,
    "bookingdates": { "checkin": "2018-01-01", "checkout": "2019-01-01" }
  }'
```

---
---

## TS-06 — Full Update Booking (PUT)

> **Endpoint:** `PUT /booking/{id}`  
> **Base URL:** `https://restful-booker.herokuapp.com/booking/{id}`  
> **Auth Required:** Yes — `Cookie: token=<token>` or Basic Auth

| Scenario TID | TestCase Description | PreCondition | Test Steps | Expected Result | Actual Result | Status | Priority | Is Automated |
|:---:|---|---|---|---|:---:|:---:|:---:|:---:|
| TC-06-01 | Verify the **response body** for a successful PUT request reflects updated values | Valid token; booking with known ID exists | 1. Generate auth token via POST `/auth`<br>2. PUT `/booking/{id}` with all fields updated<br>3. Verify response body<br>**Postman Script:**<br>`pm.test("Response body is correct", function () { var d = pm.response.json(); pm.expect(d.firstname).to.eql("James"); pm.expect(d.lastname).to.eql("Brown"); });` | Status 200; response body contains all updated fields | — | — | P0 | No |
| TC-06-02 | Verify **response header** (Content-Type) is present for successful PUT request | Valid token; booking ID exists | 1. PUT `/booking/{id}` with valid payload and token<br>2. Check response headers<br>**Postman Script:**<br>`pm.test("Content-Type is present", function () { pm.response.to.have.header("Content-Type"); });` | `Content-Type` header is present | — | — | P1 | No |
| TC-06-03 | Verify **status code is 200** for a successful PUT request | Valid token; booking ID exists | 1. PUT `/booking/{id}` with valid payload and token<br>**Postman Script:**<br>`pm.test("Status code for successful PUT is 200", function () { pm.response.to.have.status(200); });` | Status 200 | — | — | P0 | No |
| TC-06-04 | Verify that PUT request **without authorization** returns status **403** | No auth token provided | 1. PUT `/booking/{id}` with valid payload but NO Cookie or Authorization header<br>2. Verify status<br>**Postman Script:**<br>`pm.test("Status 403 without auth", function () { pm.response.to.have.status(403); });` | Status 403 Forbidden | — | — | P0 | No |
| TC-06-05 | Verify that **partial payload in PUT** (missing a required field) returns status **400** | Valid token; booking ID exists | 1. PUT `/booking/{id}` with `depositpaid` removed from payload<br>2. Send<br>**Postman Script:**<br>`pm.test("Status 400 for partial PUT", function () { pm.response.to.have.status(400); pm.response.to.have.status("Bad Request"); });` | Status 400 Bad Request | — | — | P0 | No |
| TC-06-06 | Verify that PUT request on a **non-existent booking ID** returns **404** | Valid token | 1. PUT `/booking/999999` with valid payload and token<br>2. Verify status | Status 404 | — | — | P1 | No |
| TC-06-07 | Verify that the **updated values are reflected** when GET is called after a successful PUT | Valid token; booking ID exists | 1. PUT `/booking/{id}` with `firstname: "Virat"`, `lastname: "Kohli"`<br>2. GET `/booking/{id}`<br>3. Verify GET response<br>**Postman Script:**<br>`pm.test("Update reflected in GET", function () { pm.expect(pm.response.json().firstname).to.eql("Virat"); });` | GET response shows `firstname: "Virat"`, `lastname: "Kohli"` | — | — | P0 | No |
| TC-06-08 | Verify that PUT with **invalid token** returns status **403** | Invalid/expired token | 1. PUT `/booking/{id}` with `Cookie: token=invalidtoken123`<br>2. Verify status | Status 403 Forbidden | — | — | P1 | No |

**cURL Reference:**
```bash
# Happy Path
curl -X PUT https://restful-booker.herokuapp.com/booking/1 \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H 'Cookie: token=abc123' \
  -d '{
    "firstname": "James",
    "lastname": "Brown",
    "totalprice": 111,
    "depositpaid": true,
    "bookingdates": { "checkin": "2018-01-01", "checkout": "2019-01-01" },
    "additionalneeds": "Breakfast"
  }'

# Sad Path — No Auth
curl -X PUT https://restful-booker.herokuapp.com/booking/1 \
  -H 'Content-Type: application/json' \
  -d '{"firstname":"James","lastname":"Brown","totalprice":111,"depositpaid":true,"bookingdates":{"checkin":"2018-01-01","checkout":"2019-01-01"},"additionalneeds":"Breakfast"}'
```

---
---

## TS-07 — Partial Update Booking (PATCH)

> **Endpoint:** `PATCH /booking/{id}`  
> **Base URL:** `https://restful-booker.herokuapp.com/booking/{id}`  
> **Auth Required:** Yes — `Cookie: token=<token>` or Basic Auth

| Scenario TID | TestCase Description | PreCondition | Test Steps | Expected Result | Actual Result | Status | Priority | Is Automated |
|:---:|---|---|---|---|:---:|:---:|:---:|:---:|
| TC-07-01 | Verify the **JSON response body** for a successful PATCH request | Valid token; booking exists | 1. Generate token via POST `/auth`<br>2. PATCH `/booking/{id}` with `{"firstname":"QATesterFirstName","lastname":"QATesterLastName"}`<br>3. Verify full response body<br>**Postman Script:**<br>`pm.test("PATCH body correct", function () { var d = pm.response.json(); pm.expect(d.firstname).to.eql("QATesterFirstName"); pm.expect(d.lastname).to.eql("QATesterLastName"); });` | Status 200; all fields returned; `firstname` and `lastname` updated | — | — | P0 | No |
| TC-07-02 | Verify **Content-Type response header** is present for PATCH request | Valid token; booking exists | 1. PATCH `/booking/{id}`<br>2. Check response headers<br>**Postman Script:**<br>`pm.test("Content-Type is present", function () { pm.response.to.have.header("Content-Type"); });` | `Content-Type` header present | — | — | P1 | No |
| TC-07-03 | Verify **status code is 200** for a successful PATCH request | Valid token; booking exists | 1. PATCH `/booking/{id}` with valid partial payload and token<br>**Postman Script:**<br>`pm.test("Successful PATCH is 200", function () { pm.expect(pm.response.code).to.be.oneOf([200, 200]); });` | Status 200 | — | — | P0 | No |
| TC-07-04 | Verify that PATCH request **without authorization** returns status **403** | No token provided | 1. PATCH `/booking/{id}` without Cookie/Authorization header<br>2. Send and verify<br>**Postman Script:**<br>`pm.test("403 without auth", function () { pm.response.to.have.status(403); });` | Status 403 Forbidden | — | — | P0 | No |
| TC-07-05 | Verify that PATCH with **blank JSON body** `{}` is handled | Valid token; booking exists | 1. PATCH `/booking/{id}` with empty body `{}`<br>2. Send and verify | Status 200 (no change) or 400 (rejected) per implementation | — | — | P1 | No |
| TC-07-06 | Verify correct error code when PATCH uses **incorrect field names** in payload | Valid token; booking exists | 1. PATCH `/booking/{id}` with `{"Helloname":"QA","middlename":"QAlast"}`<br>2. Send and verify<br>**Postman Script:**<br>`pm.test("Status 400 for wrong field names", function () { pm.response.to.have.status(400); });` | Status 400 Bad Request | — | — | P1 | No |
| TC-07-07 | Verify that updated values from PATCH are **reflected in GET** response | Valid token; booking exists | 1. PATCH `/booking/{id}` with `{"firstname":"UpdatedName"}`<br>2. GET `/booking/{id}`<br>3. Verify GET response<br>**Postman Script:**<br>`pm.test("PATCH reflected in GET", function () { pm.expect(pm.response.json().firstname).to.eql("UpdatedName"); });` | GET response shows `firstname: "UpdatedName"` | — | — | P0 | No |

**cURL Reference:**
```bash
# Happy Path
curl -X PATCH https://restful-booker.herokuapp.com/booking/1 \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  -H 'Cookie: token=abc123' \
  -d '{"firstname":"QATesterFirstName","lastname":"QATesterLastName"}'

# Sad Path — No Auth
curl -X PATCH https://restful-booker.herokuapp.com/booking/1 \
  -H 'Content-Type: application/json' \
  -d '{"firstname":"QATesterFirstName"}'
```

---
---

## TS-08 — Delete Booking

> **Endpoint:** `DELETE /booking/{id}`  
> **Base URL:** `https://restful-booker.herokuapp.com/booking/{id}`  
> **Auth Required:** Yes — `Cookie: token=<token>` or Basic Auth

| Scenario TID | TestCase Description | PreCondition | Test Steps | Expected Result | Actual Result | Status | Priority | Is Automated |
|:---:|---|---|---|---|:---:|:---:|:---:|:---:|
| TC-08-01 | Verify that a user is able to **delete a booking successfully** with valid token and ID | Valid token; booking ID exists | 1. Generate token via POST `/auth`<br>2. DELETE `/booking/{id}` with Cookie header<br>3. Verify status<br>**Postman Script:**<br>`pm.test("Status 201 on delete", function () { pm.response.to.have.status(201); });` | Status 201 Created (API-specific); booking deleted | — | — | P0 | No |
| TC-08-02 | Verify that after deletion, GET `/booking/{id}` returns **404** | Booking just deleted | 1. DELETE `/booking/{id}`<br>2. GET `/booking/{id}`<br>3. Verify GET returns 404<br>**Postman Script:**<br>`pm.test("Booking no longer exists", function () { pm.response.to.have.status(404); });` | GET returns status 404 | — | — | P0 | No |
| TC-08-03 | Verify that DELETE **without authorization** returns status **403** | No token provided | 1. DELETE `/booking/{id}` without Cookie or Auth header<br>**Postman Script:**<br>`pm.test("403 without auth", function () { pm.response.to.have.status(403); });` | Status 403 Forbidden | — | — | P0 | No |
| TC-08-04 | Verify that DELETE on a **non-existent booking ID** returns **404** | Valid token; ID does not exist | 1. DELETE `/booking/999999` with valid token<br>**Postman Script:**<br>`pm.test("404 for non-existent booking", function () { pm.response.to.have.status(404); });` | Status 404 | — | — | P1 | No |
| TC-08-05 | Verify that DELETE with an **invalid token** returns status **403** | Invalid token | 1. DELETE `/booking/{id}` with `Cookie: token=badtoken`<br>2. Verify status | Status 403 Forbidden | — | — | P1 | No |

**cURL Reference:**
```bash
# Happy Path
curl -X DELETE https://restful-booker.herokuapp.com/booking/1 \
  -H 'Content-Type: application/json' \
  -H 'Cookie: token=abc123'

# Sad Path — No Auth
curl -X DELETE https://restful-booker.herokuapp.com/booking/1 \
  -H 'Content-Type: application/json'
```

---
---

## TS-09 — Integration Scenarios (End-to-End)

> These scenarios test chained API calls across multiple endpoints to validate system-level behavior.

| Scenario TID | Test Scenario | Test Case ID | Test Case Title | Pre Condition | Steps to Execute | Expected Result | Actual Result | Status | Executed QA Name |
|:---:|---|:---:|---|---|---|---|:---:|:---:|:---:|
| TS-09-01 | Create → Update → Verify | TC-INT-01 | Create a booking, update the booking name via PUT, then GET by ID and verify the updated name | Token generated; Postman installed | 1. POST `/booking` with valid payload → note `bookingid`<br>2. PUT `/booking/{bookingid}` with updated `firstname`<br>3. GET `/booking/{bookingid}`<br>4. Assert GET response `firstname` matches PUT payload | GET response reflects updated `firstname`; all operations return 200 | — | — | — |
| TS-09-02 | Create → Delete → Verify | TC-INT-02 | Create a booking, delete it by ID, then verify via GET that it no longer exists | Token generated; Postman installed | 1. POST `/booking` → note `bookingid`<br>2. DELETE `/booking/{bookingid}` with token<br>3. GET `/booking/{bookingid}`<br>4. Assert GET returns 404 | DELETE returns 201; GET returns 404 | — | — | — |
| TS-09-03 | GetAll → Update → Verify | TC-INT-03 | Get an existing booking ID from GET All, update it via PUT, then GET by ID and verify | At least one booking exists; token generated | 1. GET `/booking` → pick any `bookingid`<br>2. PUT `/booking/{bookingid}` with updated values<br>3. GET `/booking/{bookingid}`<br>4. Assert response matches updated values | GET response reflects all PUT changes | — | — | — |
| TS-09-04 | Create → PATCH → Verify | TC-INT-04 | Create a booking, partially update via PATCH, then GET and verify only patched fields changed | Token generated; Postman installed | 1. POST `/booking` → note `bookingid` and original `lastname`<br>2. PATCH `/booking/{bookingid}` with only `firstname` updated<br>3. GET `/booking/{bookingid}`<br>4. Assert `firstname` updated, `lastname` unchanged | Only `firstname` is updated; all other fields remain as created | — | — | — |
| TS-09-05 | Update on Deleted Booking | TC-INT-05 | Create a booking, delete it, then attempt a PUT update and verify 404 | Token generated; Postman installed | 1. POST `/booking` → note `bookingid`<br>2. DELETE `/booking/{bookingid}`<br>3. PUT `/booking/{bookingid}` with full payload<br>4. Verify PUT response | PUT returns 404; deleted booking cannot be updated | — | — | — |
| TS-09-06 | Invalid Creation → Error Validation | TC-INT-06 | Attempt to create a booking with a wrong/invalid JSON payload and verify system error response | Postman installed | 1. POST `/booking` with malformed JSON payload (e.g., missing closing brace)<br>2. Verify response<br>3. POST `/booking` with correct payload as a follow-up control<br>4. Verify control creates successfully | First request: 400/500 error; Second request: 200 with valid `bookingid` | — | — | — |

---
---

## Common Verification Checklist

| HTTP Method | ID Required | Auth Required | Payload Required | Expected Status | Response Must Contain |
|:-----------:|:-----------:|:-------------:|:----------------:|:---------------:|-----------------------|
| GET (single) | ✅ | ❌ | ❌ | 200 | All booking keys |
| GET (all)    | ❌ | ❌ | ❌ | 200 | Array of `bookingid` |
| POST         | ❌ | ❌ | ✅ | 200 | `bookingid` + all keys |
| PUT          | ✅ | ✅ | ✅ (all keys) | 200 | All updated keys |
| PATCH        | ✅ | ✅ | ✅ (partial ok) | 200 | All keys + GET verification |
| DELETE       | ✅ | ✅ | ❌ | 201 | GET → 404 |

---

## Test Data Reference

| Field              | Valid Value                | Invalid / Edge Case Values                        |
|--------------------|----------------------------|---------------------------------------------------|
| `firstname`        | `"Jim"`                    | `""`, `null`, `123`, `"$$$"`, `"وتتحمّل"`, `"𡨸漢"`, 50+ chars |
| `lastname`         | `"Brown"`                  | `""`, `null`, `123`, `"@@@"`                      |
| `totalprice`       | `111`                      | `-1`, `0`, `1100000000000000000`, `12.34`, `"abc"` |
| `depositpaid`      | `true`                     | `false`, `null`, `"true"`, `1`                    |
| `checkin`          | `"2018-01-01"`             | `"31/2/23"`, `""`, `null`, future date, past date |
| `checkout`         | `"2019-01-01"`             | Before checkin, same as checkin, `null`           |
| `additionalneeds`  | `"Breakfast"`              | `""`, `null`, `[]`, 200+ chars                    |
| `username` (auth)  | `"admin"`                  | `""`, `-1`, `"!@#$"`, Arabic, Chinese, null       |
| `password` (auth)  | `"password123"`            | `""`, `-1`, `"!@#$"`, null                        |
| `booking id`       | Valid integer (e.g., `1`)  | `999999`, `-1`, `"abc"`, `null`                   |

---

## Newman Automation Reference

```bash
# Install Newman
npm install -g newman

# Run a collection
newman run RestfulBooker_Collection.json

# Run with environment variables
newman run RestfulBooker_Collection.json -e RestfulBooker_Env.json

# Run with HTML report
newman run RestfulBooker_Collection.json \
  -e RestfulBooker_Env.json \
  -r htmlextra \
  --reporter-htmlextra-export ./reports/test-report.html

# Run with JUnit report (for CI/CD)
newman run RestfulBooker_Collection.json \
  -r junit \
  --reporter-junit-export ./reports/junit-report.xml
```

---

*End of RICEPOT Test Case Document — Restful Booker API*
