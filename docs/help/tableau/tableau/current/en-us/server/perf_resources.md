---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 975477124703332e24c22843cd5ec0ddfbc1503b1d7399bb6eea97bfbf9e9a22
title: Performance Monitoring Tools
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/perf_resources.md
canonical_url: https://help.tableau.com/current/server/en-us/perf_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df35f312ebf5c452ad4ca1e061d594d8684bc19966f3ac4669926ee2b09d4e91
description: Overview of external tools for monitoring and tuning Tableau Server performance.
---
[Skip to main content](#main-content)

# Performance Monitoring Tools

This topic describes external resources that you can use to monitor and tune performance.

Tableau Server includes several tools that you can use to monitor server performance and health. For more information about these tools, see [Performance Monitoring Overview](https://help.tableau.com/current/server/en-us/perf_monitor.htm).

**Disclaimer**: This topic includes information about third-party and community supported products. Please note that while we make every effort to keep references to third-party and community content accurate, the information we provide here might change without notice. For the most up-to-date information, please consult the documentation for products referenced here. To learn more about community supported tools, see [Support levels for IT and developer tools](https://www.tableau.com/support-levels-it-and-developer-tools).

- [TabJolt](https://github.com/tableau/tabjolt). A load and performance testing tool that you can use to understand how Tableau Server scales with your workloads, in your environment, and to inform your scalability and capacity needs. Here are some key use cases for when you would use TabJolt:
    
    - To establish a baseline for server performance and test deployments before pushing them to production environments.
    - In a new Tableau Server, to help understand how the new server scales in your environment, specifically to your hardware and workload?
    - Before upgrading to understand the new version will scale in your environment.
    - To find the best server deployment configuration, given your hardware, workbooks and environments.
- [Replayer](https://community.tableau.com/s/question/0D54T00000CWd7cSAD/replayer). A tool that can replay log-based real user traffic from a Tableau Server against any other server or configuration. It replays Tableau Server single- or multi-user sessions. Here are some ways that Replay can be used:
    
    - Playback specific Tableau Server sessions, and filter the session based upon start time or RequestID.
    - Use it to simulate load conditions so that you can test how to scale and balance your Tableau Server installations.
    - Perform regression testing by running and comparing end-to-end user scenarios for Tableau Server upgrades.
    - Capture and report HTTP exceptions that occur in a single-user session.
    - Replay a defect, so that you can troubleshoot and verify that it is fixed.
- [Scout](https://community.tableau.com/s/question/0D54T00000G54CP/getting-started-scout). An exploratory tool that captures performance metrics across any workbooks on both Tableau Desktop and Tableau Server Here are some ways that Scout can be used:
    
    - Find slow workbooks on Server.
    - Validate performance improvements or regressions after making server configuration or topology changes.
    - Validate that workbooks and dashboards are loading properly after upgrading to new Tableau Server.
    - Validate that workbooks are still working properly after data source changes.
- [TabMon](https://github.com/tableau/TabMon). A monitoring tool that uses Windows Performance Monitor and Java Management Extensions to record performance data about Tableau Server to a PostGreSQL database.
- [Microsoft System Center](https://www.microsoft.com/en-us/cloud-platform/system-center-2012-r2). A set of server management products for monitoring, configuration, automation, and more.
- [Sitescope](https://software.microfocus.com/en-us/products/sitescope-application-monitoring/overview). An agentless application monitoring tool.
- [Zabbix](http://www.zabbix.com/). An open-source, real-time monitoring tool.
- [Splunk](http://www.splunk.com/). A tool for monitoring and analyzing machine data, including logs.
- [Graylog](https://www.graylog.org/). An open-source log management tool.