---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3e15033af5c0cc51c6268b32347281b3a9dbcddcb0d08f7a4e75f942ccc5cea
title: Product Models for Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_product_models_for_enterprise_salesmanagement_55360.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_product_models_for_enterprise_salesmanagement_55360.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcc6dbe5cd5e7f9011a5da2acdeb8c7c61b3e5d675cc139f2d46904b57b781d2
description: Enterprise Sales Management includes Business Internet, Mobile, VPN, and SD-WAN product models. Corresponding Order Management templates help map offers to products and customer-facing services to support order orchestration.
products:
  - Communications
release: "264"
---
# Product Models for Enterprise Sales Management (Managed Package)

Enterprise Sales Management includes Business Internet, Mobile, VPN, and SD-WAN product models. Corresponding Order Management templates help map offers to products and customer-facing services to support order orchestration.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

## Business Internet

The Business Internet product model includes the following plans:

- Business Internet Enhanced
- Business Internet Essential
- Business Internet Pro

Each tier includes variations of the following:

- A fixed access line to the customer's premises, which can be wired or wireless
- Customer premises equipment (CPE): A termination device located in the premises, such as a modem, router, or access point
- Installation services
- Additional Internet Services: Supplementary services, such as security solutions, static IP addresses, mailboxes, security licenses, and hosting
- Accessories: Additional hardware, such as access points, Wi-Fi extenders, and cables
- Business-specific features: Additional services not typically available to consumers, such as:
    
    - Public Wi-Fi for customers and office visitors
    - Wireless backup to provide limited access line protection

Business Internet Diagram:

![Internet Service Provider Product Model Diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/communication_cloud___business_mobile_diagram___businessinternet__1_.png)

## Business Mobile

The Business Mobile product model includes the following plans:

- Business Mobile Enhanced
- Business Mobile Essential
- Business Mobile Pro
- Business Mobile Pro+

Each plan includes similar services but provides different values for voice, data, SMS, and other services.

Business Mobile Diagram:

![Mobile Phone Product Model Diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/communication_cloud___business_mobile_diagram___businessmobile.png)

## Business VPN

Business VPN: A wide-area network (WAN) solution that supports different WAN use-cases, such as Internet breakout to local access points, site connections, connections to a data center, and combinations of the following items:

- WAN site: A physical location where a site access line terminates and CPE is installed. To enable changes contained within a particular site and separate charges per site, a WAN site is considered to be a separate product element. The WAN solution assumes that a site access line already exists at customer premises.
- Ethernet virtual connection (EVC): An association between an EVC and a user network interface (UNI), such as an E-LINE EVC with two endpoints or an E-LAN with many endpoints. For virtual local area network (VLAN) based WANs such as an Ethernet virtual private (EVP) LAN, multiple endpoints can reside in a single UNI.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note
    
    For scalability, the Business VPN product model considers EVC endpoints to be part of a WAN site even though they typically considered to be part of an EVC.
- User network interface (UNI): A physical network interface port where equipment such as a customer LAN is connected. A single CPE item can host multiple UNIs, such as to terminate multiple EVCs or to enable protection schema.
- Customer premises equipment (CPE): A physical device typically exists at each customer site. However, its description in the product model can vary to support special circumstances such as the following:
    
    - Reusing existing CPE from another network solution previously deployed at the site
    - Multiple CPEs installed at a site to terminate different EVCs
    - When the UNI is on a provider edge (PE) router

Business VPN Diagram:

![Business VPN Service Product Model Diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/communication_cloud___business_mobile_diagram___businessvpn.png)

## SD-WAN

Software-defined Wide Area Network (SD-WAN) provides application-level routing and traffic management capabilities across the WAN. In other words, SD-WAN facilitates high-level routing decisions based on the examination of the traffic flow across the WAN at the level of user applications. SD-WAN is a virtual solution that is agnostic to the underlying layer 1 and layer 2 architectures.

In the Cisco Meraki SD-WAN product model, the MX series of devices provide SD-WAN service connectivity and functionality. This product model includes offerings based on the following components, which you can customize based on your requirements:

- Meraki SD-WAN Offer Types
    
    Can be customized based on the following:
    
    - SD-WAN Bandwidth: 50, 100, or 200 Mbps
    - SD-WAN Network Topology: Independent Branch Locations, Fully Meshed, or Hub and Spoke
    - Contract Details: Month-to-month or yearly with the option to choose up to 10 years at once
- Meraki Device: This is the CPE that acts as the SD-WAN controller. After choosing the device model, select a license type, such as Enterprise, Advanced Security, or Secure SD-WAN Plus.
- SD-WAN Configuration
    
    Can be customized based on the following:
    
    - Secondary Transport: A combination of the bandwidth, SD-WAN subnet mask, gateway IP address, transport sequence, IP protocols, and gateway IP configuration
    - Primary Transport (Optional Add-on Service): A combination of bandwidth, SD-WAN subnet mask, gateway IP address, IP protocol, and gateway IP configuration

SD-Wan Diagram:

![Wide Area Network Product Model Diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/esm_meraki_sd_wan___meraki_sd_wan.png)