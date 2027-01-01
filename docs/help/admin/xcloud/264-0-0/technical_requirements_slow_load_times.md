---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0f9185e1f6e318083f57bfe2714e44bb1ee2c135cf9b8767b96bb222ad4bf7d
title: Improve Speed and Performance of Lightning Experience Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/technical_requirements_slow_load_times.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_slow_load_times.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c02408574c9d1c298207d122d3b9a16b204bb471e72c37b2827064830bc726b
description: Network, device, browser, and org configuration issues can all affect your Lightning Experience page performance. Learn best practices and common solutions to speed up your system if you’re experiencing sluggishness or long page-load times.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Improve Speed and Performance of Lightning Experience Pages

Network, device, browser, and org configuration issues can all affect your Lightning Experience page performance. Learn best practices and common solutions to speed up your system if you’re experiencing sluggishness or long page-load times.

The most important factors in predicting page load times are Octane 2.0 score, network latency, download speed, and the amount of customization on a given page.

You can measure your performance by running the Salesforce Performance Test. To run the test, append `speedtest.jsp` to your org’s domain.

```
https://MyDomainName.lightning.force.com/speedtest.jsp
```

- **[Scale Test](https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_performance_assistant.htm&release=264.0.0&type=5)**  
    To ensure that your Salesforce implementation meets your future needs, it’s important to develop and test your system with scale in mind. Meet Scale Test, your central hub of information and resources about scalability and performance testing with Salesforce.
- **[What Is EPT?](https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_ept.htm&release=264.0.0&type=5)**  
    Experienced Page Time (EPT) is a performance metric Salesforce uses in Lightning to measure page load time. EPT measures how long it takes for a page to load into a state that a user can meaningfully interact with.
- **[Measure Performance for Your Salesforce Org](https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_measuring_ept.htm&release=264.0.0&type=5)**  
    Set up your test org and test client, and accurately measure performance.
- **[Network Best Practices](https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_network.htm&release=264.0.0&type=5)**  
    Issues within your network or latency between your device and your Salesforce environment can affect load times.
- **[Device and Browser Best Practices](https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_device_browser.htm&release=264.0.0&type=5)**  
    To improve device and browser performance, you can take some simple steps. Slow load times can result from devices that don't meet Salesforce minimum technical requirements. Also, plug-ins, extensions, and excessive tabs can consume processing power and memory, degrading performance.
- **[Org Configuration Best Practices](https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_org.htm&release=264.0.0&type=5)**  
    The way your Salesforce org is configured can lead to slow performance.
- **[Improve Virtual Desktop Environment Performance](https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_vdi.htm&release=264.0.0&type=5)**  
    Virtual desktop environments sometimes have older processors and are shared by multiple users, potentially resulting in slower page load times. To predict how a virtual desktop performs with Lightning Experience, run performance tests from within the virtual environment.

#### See Also

- [Technical Requirements for Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements.htm&release=264.0.0&type=5 "The minimum and recommended technical requirements for Lightning Experience.")
- [_Trailhead_: Lightning Experience Performance Optimization](https://trailhead.salesforce.com/en/content/learn/modules/lightning-experience-performance-optimization)
- [Improve Report Performance](https://help.salesforce.com/s/articleView?id=analytics.improving_report_performance.htm&type=5&language=en_US)
- [Improve Dashboard Performance: Best Practices](https://help.salesforce.com/s/articleView?id=analytics.improving_dashboard_performance.htm&type=5&language=en_US)
- [_Developer Guide_: Best Practices for Optimizing Visualforce Performance](https://developer.salesforce.com/docs/atlas.en-us.salesforce_visualforce_best_practices.meta/salesforce_visualforce_best_practices/pages_best_practices_perf_optimizations.htm)
- [_Developer Blog_: Lightning Web Components Performance Best Practices](https://developer.salesforce.com/blogs/2020/06/lightning-web-components-performance-best-practices.html)