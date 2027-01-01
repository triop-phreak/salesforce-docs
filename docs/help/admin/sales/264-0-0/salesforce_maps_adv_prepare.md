---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aad9045e479da6e3be4e7d282b194c9feff88c8abb22035391d2cb8d672f1ee1
title: Preparing for Routing Automation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_adv_prepare.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_prepare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18d00a512a34319f39dd2b974076e4408ca06cfbca205e1622b15584427fbfd7
description: Get systems, processes, and people in place before you create visit plans in Salesforce Maps Advanced routing. Before you begin, confirm that you installed Salesforce Maps and gave users access to it and to Salesforce Maps Advanced.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Preparing for Routing Automation

Get systems, processes, and people in place before you create visit plans in Salesforce Maps Advanced routing. Before you begin, confirm that you installed Salesforce Maps and gave users access to it and to Salesforce Maps Advanced.

- **[Designate an OAuth User for Route Optimizations](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_prepare_access.htm&release=264.0.0&type=5)**  
    Assign yourself or a colleague as the OAuth user. Salesforce Maps Advanced processes route optimizations through the OAuth user on Salesforce Maps servers. That way, no one is affected during intensive system processing.
- **[Add Trusted IP Ranges to the OAuth User’s Profile](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_trusted_ip_ranges.htm&release=264.0.0&type=5)**  
    If your org enforces IP restrictions, add the trusted IP ranges to the OAuth user’s profile so that your org can reach the backend services required by Salesforce Maps products and Sales Planning.
- **[Keep Salesforce Data up to Date](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_prepare_batch.htm&release=264.0.0&type=5)**  
    Schedule batches to send and receive data to Salesforce Maps Advanced routing.
- **[Creating a Custom Output Object for Visits](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_prepare_customoutput.htm&release=264.0.0&type=5)**  
    Set up Salesforce Maps Advanced to create events on reps’ calendars as the output of creating routes. If you don’t want to use events to represent visits, create a custom output object. For example, you can create a custom output object based on visits in Consumer Goods.
- **[Create a Custom Routable Object](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_prepare_customroutable.htm&release=264.0.0&type=5)**  
    Salesforce Maps Advanced comes with the following standard routable objects: accounts, cases, contacts, leads, and opportunities. If you want to use a different object containing location data for your customers, create a custom routable object.
- **[How Advanced Routing Profiles Work in Salesforce Maps](https://help.salesforce.com/s/articleView?id=sales.how-advanced-routing-profiles-weigh-competing-constraints.htm&release=264.0.0&type=5)**  
    When you generate routes in Salesforce Maps, a routing profile tells Advanced Routing which visit, travel, and priority constraints to honor first. Built-in presets and custom profiles set Low, Medium, High, or Not Used weights on six constraints. One profile on a Maps permission group gives your users in that group the same route behavior.

#### See Also

- [Install Salesforce Maps](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_installation.htm&release=264.0.0&type=5 "Install Salesforce Maps in a sandbox first and test it before deploying to production.")
- [Give Users Access to Salesforce Maps](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_permissions_sets.htm&release=264.0.0&type=5 "Give your users access to Salesforce Maps by assigning permission set licenses, permission sets, and permission groups.")
- [Rollout Guidelines](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_advanced_concepts_implementation_guidelines.htm&release=264.0.0&type=5 "Plan for your Salesforce Maps Advanced implementation and rollout. The better you prepare, the better your reps are able to meet with more customers in less time.")