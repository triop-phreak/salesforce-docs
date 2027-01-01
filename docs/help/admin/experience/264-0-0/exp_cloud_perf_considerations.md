---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6869bcf7c1eeb6e2ecb967f8158ae37e7049b9a82c7adab06a2b0e0af79aa16c
title: The Scale of Your Experience Cloud Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/exp_cloud_perf_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.exp_cloud_perf_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 610d376521b98c8beb31a1ecd89f74965dc9ef5ff209483a5790d9b8e3d91fbf
description: Large-scale sites are more than just sites that support a large volume of users. Transaction loads, and heavy traffic patterns also impact the scale of a site. Large-scale sites can benefit from performance and scale optimization tools. Your account representative can advise you on which performance and scale optimizations to enable.
products:
  - Experiences
release: "264"
---
# The Scale of Your Experience Cloud Sites

Large-scale sites are more than just sites that support a large volume of users. Transaction loads, and heavy traffic patterns also impact the scale of a site. Large-scale sites can benefit from performance and scale optimization tools. Your account representative can advise you on which performance and scale optimizations to enable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

You can ask several questions to determine the scale of your site.

## Are You Using a License That Supports Your Users?

Salesforce has the tools to help your site serve all your users and grant them access to the data that they require. The Customer Community license is designed to handle a large volume of users who only need limited access to CRM objects. Licenses such as the role-based Customer Community Plus and the Partner Community licenses are designed to grant more access to CRM objects, but they support fewer users.

Enabling Account Role Optimization (ARO) can significantly increase the number of users that a license can accommodate. If still more roles are needed, you can configure a person account owner power user. Person account owner power users can own as many customer or partner portal accounts as are needed.

## Does Your Site Have High-Volume Traffic or Transactions?

High-volume traffic can affect the performance and scale of a site, and the type of traffic matters. Here are some considerations.

Determine the percentage of unauthenticated guest users and authenticated, logged-in users, and then use the tools that suit your site traffic.

Authenticated Traffic

Are visitors logging in when accessing your site?

- How many visitors are logging in during peak traffic periods?
- How many visitors are logging in on average during routine traffic periods?
- How frequent are traffic peaks?

Unauthenticated (Guest) Traffic

Are visitors viewing content or are they registering on your site? How many visitors are registering during peak traffic times? How many visitors register on average?

- For high registrations, we recommend [processing self-registration requests using micro-batching](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_high_volume_self_reg_apex.htm&release=264.0.0&type=5 "Your Experience Cloud site can handle twice as many self-registration requests at a time when they’re collected into batches and processed asynchronously rather than one at a time. The accounts and contacts created are owned and managed by the community administrator. After a batch is processed successfully, users receive an email with their login instructions. Batch processing self-registration requests improves performance and keeps your site moving during heavy traffic spikes. Minimal coding is required when you use the Apex controller that manages your self-registration flow.") so you can register twice as many guests at a time.
- For high content viewing, set up a custom domain that uses the [Salesforce content delivery network (CDN)](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_salesforce_cdn.htm&type=5&language=en_US) to reduce page load times.

Tailor your performance tools based on page traffic. Which pages do visitors view most, and how many views are there during high-traffic times? How many views do your pages average?

- For high-volume traffic, the [Salesforce CDN](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_salesforce_cdn.htm&type=5&language=en_US) can reduce load times.
- To build a robust and lightweight platform with unparalleled performance, we recommend the Lightning Web Runtime (LWR) platform.
- For faster page load times and performance, we recommend Progressive Rendering, which improves individual page performance.

You can also tailor your performance tools based on how users interact with the content on your site. Do visitors view content, or do they create CRM object records? If many users create records, we recommend enabling [high-volume record creation using micro-batching](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_high_volume_record_creation_builder.htm&release=264.0.0&type=5 "Use the Create Record Form, Contact Support Form, or Lead Form (LWC) components to create cases, leads, and custom objects more efficiently. When records are collected into batches and processed asynchronously, your site can process more records at a time. Batch processing improves performance and keeps your site moving during traffic spikes.").

Evaluating site performance patterns gives insight into performance bottlenecks. And you can identify areas where increasing limits can help your site perform to the level required. For all high-volume sites, we recommend enabling Page Optimizer and regularly conducting performance and scale tests.

## Does Your Site Use Many Roles?

If your high-volume site uses role-based licenses such as the Customer Community Plus and Partner Community licenses, unnecessary roles can result. Business accounts automatically create a default number of roles for each new account. Roles are created to aid in sharing data between two accounts, but not all members share data. Reducing the number of roles can improve the performance and scale of your site. [Enabling Account Role Optimization (ARO)](https://help.salesforce.com/s/articleView?id=platform.networks_partners_optimize_roles.htm&type=5&language=en_US) delays the creation of account roles until more than one user is added to a business account. If the account has a single user, then roles aren’t created for that account. [Configure person account owner power users](https://developer.salesforce.com/docs/atlas.en-us.sfFieldRef.meta/sfFieldRef/salesforce_field_reference_PersonAccountOwnerPowerUser.htm) if your site must support even more customer or partner portal accounts.

## Are You Customizing the Standard Salesforce Experience?

We test our standard templates, components, and objects for performance. Your customizations tailor your experiences to meet customer needs but can affect site performance. Common customizations include adding Apex code, creating a custom page or custom components, and embedding managed packages from AppExchange. We recommend that you test for performance and scale before and after launch, and regularly thereafter, to understand your site’s limits.

## Are You Using Additional Services on Your Site at Scale?

Experience Cloud sites are often used in tandem with services created by Salesforce or by our independent software vendors (ISVs). Whether standard or custom, evaluate how these products perform at scale. Work with your Salesforce account representative for Salesforce product information. Contact your ISV for information about their services’ performance and scale. We recommend regularly testing your Experience Cloud sites that are combined with other products for performance and scale.