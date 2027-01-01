---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d77d0c419a767013dd3db5e16c4445a70dd7c2397044fb57afec9d9f05e9d965
title: Third-Party Cookies in Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ctc_partitioned_cookies.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ctc_partitioned_cookies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7aa5cebd5abb391f16e83c4af092f088720c16d1a620eeb726bed5a402796b4d
description: Marketing Cloud Engagement uses third-party cookies to track how users interact with your websites. Most web browsers have discontinued—or are in the process of discontinuing—support for third-party cookies. To ensure that you have access to the same engagement data that you’ve always had, Marketing Cloud Engagement uses partitioned cookies, sometimes known as Cookies Having Independent Partitioned State (CHIPS).
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Third-Party Cookies in Marketing Cloud Engagement

Marketing Cloud Engagement uses third-party cookies to track how users interact with your websites. Most web browsers have discontinued—or are in the process of discontinuing—support for third-party cookies. To ensure that you have access to the same engagement data that you’ve always had, Marketing Cloud Engagement uses partitioned cookies, sometimes known as Cookies Having Independent Partitioned State (CHIPS).

If you use Collect Tracking Code to capture data about visitors to your websites, you don’t need to do anything to implement partitioned cookies. The cookies that Collect Tracking Code uses to track user interactions have partitioning enabled by default. Because these cookies are partitioned, they continue to work in browsers that no longer support unpartitioned third-party cookies.

## Web Browsers That No Longer Support Third-Party Cookies

Recent versions of Firefox and Safari block third-party cookies by default. Google plans to discontinue support for unpartitioned third-party cookies in the desktop and mobile versions of Chrome in late 2024. After this date, Chrome will only accept partitioned third-party cookies. Other common web browsers, including Edge and Opera, are based on the same underlying code as Chrome and are likely to adopt the same features as Chrome.

## Why Browser Developers Are Discontinuing Support for Third-Party Cookies

Third-party cookies are an important tool for helping web-based applications track information such as login details and user preferences. However, third-party cookies can also be used to track a user’s activities across multiple websites without that user’s knowledge. For this reason, third-party cookies can represent a compliance risk for marketers and a privacy risk for end users.

## How Partitioned Cookies Work

A partitioned cookie can collect data only on a single site. For example, a user goes to a website called dreamhouserealty.com. The site contains an iframe, which brings in content from the web domain webtracker.example. The webtracker.example site in the iframe sets a cookie on the user’s device.

Later, the same user visits the website ursamajorsolar.com, which contains the same iframe from webtracker.example. In this scenario, the cookie that webtracker.example set can now access the cookies that were set on both dreamhouserealty.com and ursamajorsolar.com. As a result, webtracker.example can track usage behaviors across multiple websites and tie them back to a single user.

With partitioned cookies, webtracker.example can still set cookies on both sites. However, because the cookies are partitioned, webtracker.example can’t connect the user’s behaviors on dreamhouserealty.com to behaviors on ursamajorsolar.com.

#### See Also

- [CHIPS on the W3C Privacy Community Group’s Github repository](https://github.com/privacycg/CHIPS)
- [Cookies Having Independent Partitioned State on the Chrome Developers site](https://developer.chrome.com/en/docs/privacy-sandbox/chips/)
- [Cookies Having Independent Partitioned State on Mozilla.org](https://developer.mozilla.org/en-US/docs/Web/Privacy/Partitioned_cookies)