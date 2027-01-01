---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97b8ded5515ff03c17dfb417203f96983af033d08e414f215d9bddfdfaecbaad
title: Technical Requirements for Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/technical_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e02c02a5ae9946408b60afd8d59e563a4b58728713d796eaab345428cae3ddd0
description: The minimum and recommended technical requirements for Lightning Experience.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Technical Requirements for Lightning Experience

The minimum and recommended technical requirements for Lightning Experience.

For the fastest and most stable experience, we recommend:

- An Octane 2.0 score of 30,000 or greater
- Network latency of 150 ms or less
- Download speed of 3 Mbps or greater
- At least 8 GB of RAM, with 3 GB available for Salesforce browser tabs

Minimum requirements are:

- An Octane 2.0 score of 20,000 or greater
- Network latency of 200 ms or less
- Download speed of 1 Mbps or greater
- At least 5 GB of RAM, with 2 GB available for Salesforce browser tabs

Based on our lab tests, the minimum requirements result in 50% slower page load times and login load times versus the recommended specifications. Users that use over 1,000 records a day are more likely to have their browser tab crash when using the minimum requirements due to memory limits.

You can find your Octane 2.0 score, latency, and download speed by running the Salesforce Performance test. To run the test, append `speedtest.jsp` to your org’s domain.

```
https://MyDomainName.lightning.force.com/speedtest.jsp
```

We recommend running this test on the same hardware, network, physical location, and browser as your users. For virtual environments, such as VDI, run all tests from within that virtual environment.

Octane 2.0 is a benchmark developed by Google that measures JavaScript performance. A higher Octane 2.0 score correlates to faster page load times. Octane 2.0 factors in your computer hardware and browser choice.

- Using newer-generation hardware with faster CPUs generates higher Octane 2.0 scores.
- Using the latest version of Salesforce-supported browsers generates higher Octane 2.0 scores.
    - IE11 results in low Octane 2.0 scores and much slower page load speeds.

- **[Technical Requirements for Phones](https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_phone.htm&release=264.0.0&type=5)**  
    The recommended technical requirements for Lightning Experience on phones.

#### See Also

- [Improve Speed and Performance of Lightning Experience Pages](https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_slow_load_times.htm&release=264.0.0&type=5 "Network, device, browser, and org configuration issues can all affect your Lightning Experience page performance. Learn best practices and common solutions to speed up your system if you’re experiencing sluggishness or long page-load times.")
- [Lightning Console Technical Requirements](https://help.salesforce.com/s/articleView?id=service.console2_technical_requirements.htm&type=5&language=en_US)
- [Lightning Reports and Dashboards Technical Requirements](https://help.salesforce.com/s/articleView?id=analytics.rd_reports_dashboards_technical_requirements.htm&type=5&language=en_US)
- [CRM Analytics Requirements](https://help.salesforce.com/s/articleView?id=analytics.bi_requirements.htm&type=5&language=en_US)
- [Improve Virtual Desktop Environment Performance](https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_vdi.htm&release=264.0.0&type=5 "Virtual desktop environments sometimes have older processors and are shared by multiple users, potentially resulting in slower page load times. To predict how a virtual desktop performs with Lightning Experience, run performance tests from within the virtual environment.")