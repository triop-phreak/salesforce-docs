---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1eb4263184ace4b491f68c4baec405dc56015b80a3266d9b0f33e297de0a381b
title: Technical Requirements and Performance Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/technical_requirements_hub.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_hub.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f096e10e18df19849c78274ed15b4b82b1a76c67675e8096ae739fe96b3504b
description: Review the recommended technical requirements and performance best practices to optimize your Salesforce implementation.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Technical Requirements and Performance Best Practices

Review the recommended technical requirements and performance best practices to optimize your Salesforce implementation.

Salesforce provides technical requirements to help you predict whether your hardware and network can provide an acceptable and productive user experience. We strongly recommend testing the actual end-user experience with a configuration identical to what you expect to use in production. Test using the same geographic location, hardware, browser, network settings, and the expected concurrent users for shared hardware like virtual desktops. In Lightning Experience, page load times can be captured using Lightning Component Debug Mode, or by appending `?eptVisible=1` to your URL.

```
https://MyDomainName.lightning.force.com/one/one.app?eptVisible=1
```

Load times are measured in Experienced Page Time, or EPT. EPT measures how long it takes for a page to load so that a user can meaningfully interact with it.

- **[Technical Requirements for Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements.htm&release=264.0.0&type=5)**  
    The minimum and recommended technical requirements for Lightning Experience.
- **[Improve Speed and Performance of Lightning Experience Pages](https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_slow_load_times.htm&release=264.0.0&type=5)**  
    Network, device, browser, and org configuration issues can all affect your Lightning Experience page performance. Learn best practices and common solutions to speed up your system if you’re experiencing sluggishness or long page-load times.