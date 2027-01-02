---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2c2a243cda8c8c7f3c5311e2d01b81c7e4d9aa533f981e030f775eeddb11a0c4
title: Troubleshoot Inconsistent Process Status
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/trouble_inconsistent_process_status.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/trouble_inconsistent_process_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e688e4b2790a1274be9d970f0091d0569fa84aba67d8612275629e64d5852828
description: Troubleshoot inconsistent process status caused by network interfaces.
---
[Skip to main content](#main-content)

# Troubleshoot Inconsistent Process Status

**Disclaimer:** This topic includes information about a third-party product. Inclusion of this information is not an endorsement of the product, but is provided as a convenience for our customers. Please note that while we make every effort to keep references to third-party content accurate and up to date, the information we provide here might change without notice as the third-party product changes.

Follow the suggestions to resolve issues with Tableau Server process status. For additional troubleshooting steps based on process status viewed on the Status page, see [Troubleshoot Server Processes](https://help.tableau.com/v0.0/server/en-us/service_status_troubleshoot.htm).

## Issue

When Tableau Server is configured with multiple networks cards, the Status page may report inconsistent or inaccurate process status. These potential inconsistencies and inaccuracies can result in other functionality such as alerting or notifications unreliability.

## Environment

- Tableau Server 2021.2 and higher
- Tableau Server computers with multiple network cards (NICs)

## Resolution

To address this problem, you can disable the second NIC, or use the following procedure to assign metrics to each NIC on the computer.

**Note:** Updating DNS or using local routing in the etc\\hosts file to refer to the preferred IP address will not resolve this issue without also taking the following steps. For more related information, see [Error "No Tableau Server user found" And "DataServiceFailure" Occur intermittently In Multiple Network Interfaces (NICs) Environment](https://kb.tableau.com/articles/issue/error-no-tableau-server-user-found-and-dataservicefailure-occur-intermittently-in-multiple-network-interfaces-nics-environment).

### Assign metrics for each network interface

A metric is a way to indicate the “cost” of using a network interface. The higher the metric, the more expensive it is to use. By default in Windows, Automatic Metric is enabled, but you can manually assign metrics to each network interface to indicate which network interface is preferred. The lower a metric value the more preferred the interface is.

To manually configure metrics for a network interface:

1. In Control Panel, click Network and Internet.
2. Click Network and Sharing Center.
3. Click Change adapter settings.
4. Right-click on a network interface and click Properties.
5. Select Internet Protocol Version 4(TCP/IPv4) and click Properties.
6. On the General tab, click Advanced.
7. On the IP Settings tab, clear Automatic metric and enter the metric that you want in the Interface metric box.
    
    The metric indicates the cost of using the interface, so give your preferred interface a lower value than the other interface(s) on the computer.

Repeat the process for any other interfaces, giving them metrics based on their preference. The interface that Tableau Server uses should be the preferred interface and have the lowest value metric. For example, give the preferred network interface a metric of 5 and the secondary interface a value of 10.

**Disclaimer:** Although we make every effort to ensure links to external websites are accurate, up to date, and relevant, Tableau cannot take responsibility for the accuracy or freshness of pages maintained by external providers. Contact the external site for answers to questions regarding its content.

For more information about Windows and using the metric feature for IP routes, see the following Microsoft documentation:

- [https://support.microsoft.com/en-us/kb/299540](https://support.microsoft.com/en-us/kb/299540)
- [https://technet.microsoft.com/en-us/library/cc771274.aspx](https://technet.microsoft.com/en-us/library/cc771274.aspx)