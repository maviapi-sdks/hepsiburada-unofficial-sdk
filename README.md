# Hepsiburada Unofficial SDK

Unofficial **Hepsiburada API** client for Python, JavaScript/TypeScript, Go, PHP, Ruby, Java and C#. Product search listings from Hepsiburada (hepsiburada.com) — product name, brand, price, rating, and seller (merchant) for a search query.

- **2 endpoints**, each returning JSON, with one method per endpoint in every language.
- **Works with no setup.** With no key, a client uses a shared demo key (30 requests a minute and 300 a day per network).
- **Your own key lifts the limit.** [Create a free key](https://maviapi.com/sign-up?utm_source=github&utm_medium=readme&utm_campaign=sdk-hepsiburada): a 7-day trial with 5,000 credits, no card.
- **Kept working.** The API is hosted by [maviapi](https://maviapi.com/apis/hepsiburada?utm_source=github&utm_medium=readme&utm_campaign=sdk-hepsiburada), which monitors it and repairs it when the website changes.

> This project is not affiliated with, endorsed by or sponsored by Hepsiburada (hepsiburada.com). All trademarks belong to their owners.

## Quick start

### Python

```bash
pip install "git+https://github.com/maviapi-sdks/hepsiburada-unofficial-sdk#subdirectory=python"
```

```python
from hepsiburada_sdk import HepsiburadaClient

client = HepsiburadaClient()  # or HepsiburadaClient("mvk_live_...")
result = client.search(q="laptop")
print(result)
```

### JavaScript / TypeScript

```bash
npm install github:maviapi-sdks/hepsiburada-unofficial-sdk
```

```javascript
import { HepsiburadaClient } from "hepsiburada-unofficial-sdk";

const client = new HepsiburadaClient(); // or new HepsiburadaClient({ apiKey: "mvk_live_..." })
const result = await client.search({ q: "laptop" });
console.log(result);
```

### Go

```bash
go get github.com/maviapi-sdks/hepsiburada-unofficial-sdk
```

```go
package main

import (
	"context"
	"fmt"
	"log"

	hepsiburada "github.com/maviapi-sdks/hepsiburada-unofficial-sdk"
)

func main() {
	client := hepsiburada.New("") // or hepsiburada.New("mvk_live_...")
	result, err := client.Search(context.Background(), hepsiburada.Params{"q": "laptop"})
	if err != nil {
		log.Fatal(err)
	}
	fmt.Println(string(result))
}
```

### PHP

```bash
composer config repositories.hepsiburada-unofficial-sdk vcs https://github.com/maviapi-sdks/hepsiburada-unofficial-sdk
composer require maviapi-sdks/hepsiburada-unofficial-sdk:dev-main
```

```php
<?php

require 'vendor/autoload.php';

use HepsiburadaSdk\HepsiburadaClient;

$client = new HepsiburadaClient(); // or new HepsiburadaClient('mvk_live_...')
$result = $client->search(q: 'laptop');
print_r($result);
```

### Ruby

```ruby
# Gemfile
gem "hepsiburada_sdk", git: "https://github.com/maviapi-sdks/hepsiburada-unofficial-sdk", branch: "main"
```

```ruby
require "hepsiburada_sdk"

client = HepsiburadaSdk::Client.new # or HepsiburadaSdk::Client.new(api_key: "mvk_live_...")
result = client.search(q: "laptop")
puts result
```

### Java

```xml
<!-- pom.xml: the JitPack repository, then the dependency -->
<repository>
  <id>jitpack.io</id>
  <url>https://jitpack.io</url>
</repository>

<dependency>
  <groupId>com.github.maviapi-sdks</groupId>
  <artifactId>hepsiburada-unofficial-sdk</artifactId>
  <version>main-SNAPSHOT</version>
</dependency>
```

The client is one file with no dependencies, so you can also copy [`HepsiburadaClient.java`](java/src/main/java/com/maviapi/hepsiburada/HepsiburadaClient.java) into your project.

```java
import com.maviapi.hepsiburada.HepsiburadaClient;
import java.util.Map;

public class Example {
    public static void main(String[] args) {
        HepsiburadaClient client = new HepsiburadaClient(); // or new HepsiburadaClient("mvk_live_...")
        String json = client.search(Map.of("q", "laptop"));
        System.out.println(json);
    }
}
```

### C#

```bash
git clone https://github.com/maviapi-sdks/hepsiburada-unofficial-sdk
dotnet add reference hepsiburada-unofficial-sdk/csharp/HepsiburadaSdk.csproj
```

The client is one file with no dependencies, so you can also copy [`HepsiburadaClient.cs`](csharp/HepsiburadaClient.cs) into your project.

```csharp
using HepsiburadaSdk;

var client = new HepsiburadaClient(); // or new HepsiburadaClient("mvk_live_...")
var result = await client.SearchAsync(new Dictionary<string, object?> { ["q"] = "laptop" });
Console.WriteLine(result);
```

## Endpoints

| Endpoint | What it returns | Credits per call |
|---|---|---|
| [`GET /popular-products`](#get-popular-products) | Hepsiburada's top 18 best-selling ("Çok Satanlar") products in best-seller rank order (rank 1 = most sold): product id, name, price in TRY, rating, review count, product URL and image. | 5 |
| [`GET /search`](#get-search) | Hepsiburada product listings for a keyword: one results page (about 36 products) in the site's default order. | 5 |

Try each one in the browser on the [Hepsiburada API page](https://maviapi.com/apis/hepsiburada?utm_source=github&utm_medium=readme&utm_campaign=sdk-hepsiburada).

## Authentication

A client takes the key you give it. With none, it reads the `MAVIAPI_API_KEY` environment variable, and then uses the shared demo key (30 requests a minute and 300 a day per network). To get your own, [sign up](https://maviapi.com/sign-up?utm_source=github&utm_medium=readme&utm_campaign=sdk-hepsiburada) and create a key on the [keys page](https://maviapi.com/dashboard/keys). A successful request uses the credits its endpoint lists; a failed request is free. Plans are on the [pricing page](https://maviapi.com/pricing?utm_source=github&utm_medium=readme&utm_campaign=sdk-hepsiburada).

## Errors

A request the API answers with an error status raises an `ApiError` (in Go, returns an `*Error`) with the HTTP status, a machine-readable code and a message. In Java it carries the status and the response body.

| Status | Code | Meaning |
|---|---|---|
| 400 | `bad_request` | A parameter is missing or cannot be used (`bad_request`), or, with the `x-maviapi-strict: 1` request header, a query param the operation does not take was sent (`unknown_param`, with the names in `params`). |
| 401 | `missing_api_key` | No API key was sent, or the key is invalid or revoked (`missing_api_key`, `invalid_api_key`). |
| 402 | `credit_limit_reached` | The plan's credits for this period are used up. |
| 403 | `account_banned` | The account that owns the key is suspended. |
| 410 | `cursor_expired` | The stored copy of the list this cursor walks is gone. Start the list again without cursor. |
| 429 | `rate_limited` | Too many requests for this key (`rate_limited`), or too many at once for its plan (`concurrency_limited`). Wait the number of seconds in `Retry-After`. |
| 502 | `scrape_failed` | The source site could not be read this time. Retrying later usually works. |

## Endpoint reference

Base URL: `https://api.maviapi.com/v1/sites/hepsiburada`. API version 2026-12-02. The same contract is in [`openapi.json`](openapi.json).

### `GET /popular-products`

Hepsiburada's top 18 best-selling ("Çok Satanlar") products in best-seller rank order (rank 1 = most sold): product id, name, price in TRY, rating, review count, product URL and image.

Each successful request uses 5 credits.

An answer is kept up to 6 hours and given again to the same request; `age` (or the `Age` header) says how old it is. Send `max_age` in seconds for a younger one, or `max_age=0` to read the site now.

Methods: `popular_products` (Python, Ruby) · `popularProducts` (JavaScript/TypeScript, PHP, Java) · `PopularProducts` (Go) · `PopularProductsAsync` (C#)

Parameters:

- `limit` (integer, optional): Rows in one page, 1 to 200 (default 50).
- `offset` (integer, optional): Rows to skip before the page starts (default 0).
- `fields` (string, optional): Row fields to keep in a list answer, comma separated (at most 50). A dot reaches into an object, or into each object of an array (venue.city). A name no row has is a 400 that lists the fields a row has.
- `cursor` (string, optional): pagination.next_cursor of the previous page, sent with the same other params: the next page of the same stored copy of the list, so a walk never skips or repeats a row when the cache refreshes or the site reorders. A cursor for other params is 400 invalid_cursor; a copy that is gone is 410 cursor_expired (start again without cursor).
- `max_age` (integer, optional): Serve a stored answer only when it was read at most this many seconds ago (0 to 86400); older, the site is read again. Without it a stored answer is served up to the operation's x-maviapi-stored-for seconds old. 0 is refresh=true. Any other value is 400 invalid_max_age.

<details>
<summary>Example response</summary>

```json
{
  "data": {
    "source_path": "/kampanyalar/cok-satanlari-kesfet",
    "count": 18,
    "products": [
      {
        "rank": 1,
        "product_id": "HBC000042S2CG",
        "name": "Solo Ultra Tuvalet Kağıdı 40'lı",
        "url": "https://www.hepsiburada.com/solo-ultra-tuvalet-kagidi-40-li-pm-HBC000042S2CG?magaza=Hepsiburada",
        "image": "https://productimages.hepsiburada.net/s/777/222-222/110002836701161.jpg",
        "price": 334.9,
        "currency": "TRY",
        "rating": 4.7,
        "review_count": 28258
      }
    ],
    "pagination": {
      "count": 18,
      "has_more": false,
      "next_cursor": null
    },
    "fetched_at": "2026-11-27T10:26:27.010Z",
    "age": 0
  },
  "cached": null,
  "source": null,
  "pagination": {
    "total": null,
    "limit": null,
    "offset": null,
    "count": null,
    "has_more": null,
    "next_cursor": null
  },
  "fetched_at": "2026-11-25T09:30:00.000Z",
  "age": 0
}
```

</details>

### `GET /search`

Hepsiburada product listings for a keyword: one results page (about 36 products) in the site's default order.

Also gives total_product_count and last_page.

Each successful request uses 5 credits.

An answer is kept up to 6 hours and given again to the same request; `age` (or the `Age` header) says how old it is. Send `max_age` in seconds for a younger one, or `max_age=0` to read the site now.

Methods: `search` (Python, JavaScript/TypeScript, PHP, Ruby, Java) · `Search` (Go) · `SearchAsync` (C#)

Parameters:

- `q` (string, optional): search query (product keyword), e.g. "laptop". Example: `laptop`.
- `sayfa` (integer, optional): results page to fetch, 1..last_page. Example: `1`.
- `limit` (integer, optional): Rows in one page, 1 to 200 (default 50).
- `offset` (integer, optional): Rows to skip before the page starts (default 0).
- `fields` (string, optional): Row fields to keep in a list answer, comma separated (at most 50). A dot reaches into an object, or into each object of an array (venue.city). A name no row has is a 400 that lists the fields a row has.
- `cursor` (string, optional): pagination.next_cursor of the previous page, sent with the same other params: the next page of the same stored copy of the list, so a walk never skips or repeats a row when the cache refreshes or the site reorders. A cursor for other params is 400 invalid_cursor; a copy that is gone is 410 cursor_expired (start again without cursor).
- `max_age` (integer, optional): Serve a stored answer only when it was read at most this many seconds ago (0 to 86400); older, the site is read again. Without it a stored answer is served up to the operation's x-maviapi-stored-for seconds old. 0 is refresh=true. Any other value is 400 invalid_max_age.

<details>
<summary>Example response</summary>

```json
{
  "data": {
    "query": "laptop",
    "page": 1,
    "page_size": 36,
    "total_product_count": 10000,
    "last_page": 50,
    "products": [
      {
        "product_id": "HBC00003ZQ8HX",
        "sku": "HBCV00005KBEVK",
        "name": "Casper Excalibur G870 Intel Core i7 13620H 16GB 500GB SSD RTX4050 Freedos 15.6\" Taşınabilir Bilgisayar G870.1362-BVA0X-C",
        "brand": "Casper",
        "category": "Taşınabilir Bilgisayar",
        "url": "https://www.hepsiburada.com/casper-excalibur-g870-intel-core-i7-13620h-16gb-500gb-ssd-rtx4050-freedos-15-6-tasinabilir-bilgisayar-g870-1362-bva0x-c-p-HBCV00005KBEVK",
        "image": "https://productimages.hepsiburada.net/s/777/375/375/110001043709438.jpg",
        "price": 54699,
        "original_price": 54699,
        "discount_rate": 0,
        "currency": "TRY",
        "rating": 4.5,
        "review_score": 5,
        "review_count": 341,
        "merchant_name": "Hepsiburada",
        "merchant_id": "e750130c-d0ff-469f-8767-66a63af8ea0c",
        "listing_id": "f28c5ef0-f08f-4578-9c07-d4de389d1664",
        "in_stock": true
      }
    ],
    "pagination": {
      "count": 36,
      "has_more": false,
      "next_cursor": null
    },
    "fetched_at": "2026-11-27T10:26:24.671Z",
    "age": 0
  },
  "cached": null,
  "source": null,
  "pagination": {
    "total": null,
    "limit": null,
    "offset": null,
    "count": null,
    "has_more": null,
    "next_cursor": null
  },
  "fetched_at": "2026-11-25T09:30:00.000Z",
  "age": 0
}
```

</details>

## More

- [Hepsiburada API page](https://maviapi.com/apis/hepsiburada?utm_source=github&utm_medium=readme&utm_campaign=sdk-hepsiburada): live examples and the changelog.
- [OpenAPI document](https://api.maviapi.com/v1/apis/hepsiburada/openapi.json) and [Postman collection](https://api.maviapi.com/v1/apis/hepsiburada/postman.json).
- [maviapi MCP server](https://maviapi.com/docs#mcp): the same API as tools for Claude, Cursor and other AI agents.
- [All maviapi APIs](https://maviapi.com/apis?utm_source=github&utm_medium=readme&utm_campaign=sdk-hepsiburada). Need a website that is not there? [Ask for it](https://maviapi.com/?utm_source=github&utm_medium=readme&utm_campaign=sdk-hepsiburada) and get an API for it.

Other unofficial SDKs: [A101](https://github.com/maviapi-sdks/a101-unofficial-sdk) · [Airbnb](https://github.com/maviapi-sdks/airbnb-unofficial-sdk) · [Amazon Türkiye](https://github.com/maviapi-sdks/amazon-tr-unofficial-sdk) · [Booking.com](https://github.com/maviapi-sdks/booking-unofficial-sdk) · [Brave Search](https://github.com/maviapi-sdks/search-brave-unofficial-sdk) · [Bubilet](https://github.com/maviapi-sdks/bubilet-unofficial-sdk) · [FlightList](https://github.com/maviapi-sdks/flightlist-unofficial-sdk) · [GetYourGuide](https://github.com/maviapi-sdks/getyourguide-unofficial-sdk) · [Google Maps](https://github.com/maviapi-sdks/google-maps-unofficial-sdk) · [Google Search](https://github.com/maviapi-sdks/google-search-unofficial-sdk) · [Instagram](https://github.com/maviapi-sdks/instagram-unofficial-sdk) · [Kiwi.com](https://github.com/maviapi-sdks/kiwi-unofficial-sdk) · [Madrid Cultural Agenda](https://github.com/maviapi-sdks/madrid-cultural-agenda-unofficial-sdk) · [MarineTraffic](https://github.com/maviapi-sdks/marinetraffic-unofficial-sdk) · [Speedtest](https://github.com/maviapi-sdks/speedtest-unofficial-sdk) · [Trainline](https://github.com/maviapi-sdks/trainline-unofficial-sdk) · [Trendyol](https://github.com/maviapi-sdks/trendyol-unofficial-sdk) · [Tripadvisor](https://github.com/maviapi-sdks/tripadvisor-unofficial-sdk) · [Yemeksepeti](https://github.com/maviapi-sdks/yemeksepeti-unofficial-sdk) · [YouTube](https://github.com/maviapi-sdks/youtube-unofficial-sdk)

## License

MIT. See [LICENSE](LICENSE).
