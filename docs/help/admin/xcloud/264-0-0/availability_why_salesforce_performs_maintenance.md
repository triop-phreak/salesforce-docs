---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c298da7f792f62b42d9d446c818d4ab3ff9dc9ac900f30b79b466901799d851
title: Why Salesforce Performs Maintenance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/availability_why_salesforce_performs_maintenance.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.availability_why_salesforce_performs_maintenance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5110c7b4fa809c3a6c0612f4574264c39d1777581bca7e25675391ec2713f97
description: Learn why maintenance occurs and how it improves your Salesforce instance’s performance, security, and availability.
products:
  - Cross Cloud
release: "264"
---
# Why Salesforce Performs Maintenance

Learn why maintenance occurs and how it improves your Salesforce instance’s performance, security, and availability.

Like for a car or bicycle, regular maintenance is necessary to support your Salesforce org and to keep it running securely and reliably.

Here are some instance and maintenance basics. For a deeper dive, check out [Understand Salesforce Architecture](https://trailhead.salesforce.com/content/learn/modules/starting_force_com/starting_understanding_arch) on Trailhead.

Your Salesforce org is hosted on an instance. An instance is a collection of physical database servers and other networking hardware that you use to access your org when and where you need it. Instead of one server dedicated to each org, an instance hosts many customer orgs using a multitenant architecture. With multitenant architecture, your org has complete data isolation while sharing the same resources, infrastructure, and code base with other customer orgs. Salesforce learns from usage trends and evolves to meet your needs.

Salesforce doesn’t put all its eggs in one basket, so to speak. Our multitenant architecture is redundant to protect against data loss due to unforeseen downtime. Your data is stored across multiple data centers in risk-diverse locations. If a data center that hosts your instance is unavailable or fails, another data center is ready to continue service.

Allocated downtime for maintenance keeps the Salesforce infrastructure current and allows for innovation. Your org and its data live in the cloud, but the cloud has a physical component (or several) in the form of hardware. Hardware isn’t infallible. It must be maintained, upgraded, and sometimes decommissioned to improve performance and security, and to support your needs.

Salesforce uses instances to schedule maintenance and to roll out upgrades in controlled phases. For example, major release upgrades are staggered by instance. Using instances, a phased release ensures that if any issues are uncovered, they’re addressed quickly before they impact every org.