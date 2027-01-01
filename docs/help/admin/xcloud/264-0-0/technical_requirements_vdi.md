---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f25ccdcc635e3d5cd3c11d2199343234dac21e98e428fffa81535c25cf397481
title: Improve Virtual Desktop Environment Performance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/technical_requirements_vdi.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_vdi.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a8ce2de24bf9c02cbd6d386fb9918aa234841590616027944b5102f1492eae9
description: Virtual desktop environments sometimes have older processors and are shared by multiple users, potentially resulting in slower page load times. To predict how a virtual desktop performs with Lightning Experience, run performance tests from within the virtual environment.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Improve Virtual Desktop Environment Performance

Virtual desktop environments sometimes have older processors and are shared by multiple users, potentially resulting in slower page load times. To predict how a virtual desktop performs with Lightning Experience, run performance tests from within the virtual environment.

- When testing your virtual desktop environment, use as many concurrent users as expected in production, and take their usage patterns into account. Run `speedtest.jsp` to determine the Octane 2.0 score during concurrent use, and test page load times during concurrent use using Lightning Component Debug Mode or the `eptVisible=1` URL parameter.
- If your Octane 2.0 score is below 20,000, or you have slow page load times, Salesforce recommends upgrading your hardware, reducing the number of users per environment, or using dedicated desktops.

#### See Also

- [Technical Requirements for Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements.htm&release=264.0.0&type=5 "The minimum and recommended technical requirements for Lightning Experience.")