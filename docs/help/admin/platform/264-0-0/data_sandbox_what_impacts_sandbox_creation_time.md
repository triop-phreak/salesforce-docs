---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e55567a3c471413de6bdec313b07e09892760459ae628c39f859780a5d584ec1
title: Best Practices for Salesforce Sandbox Creation and Refresh Times
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_sandbox_what_impacts_sandbox_creation_time.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_sandbox_what_impacts_sandbox_creation_time.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b929a008d54d15dd3d0151bdc5af2f16fd3cd699b4446e5b06efab4c986fe0f4
description: Although Salesforce can’t speed up the process of creating or refreshing sandboxes, these strategies can help you to minimize sandbox copy times.
products:
  - Salesforce Platform
release: "264"
---
# Best Practices for Salesforce Sandbox Creation and Refresh Times

Although Salesforce can’t speed up the process of creating or refreshing sandboxes, these strategies can help you to minimize sandbox copy times.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_important.png)

Important Salesforce Customer Support can’t expedite the sandbox copy processing speed.

Salesforce sandboxes are designed to provide isolated environments for development, testing, and training without affecting the production environment. The creation process involves copying data and metadata from the production environment, which can be time-consuming depending on the size and complexity of the data.

## Factors That Affect Sandbox Copy Times

- Shared infrastructure: Because multiple orgs use the same underlying resources, sandbox copies can be throttled based on the load on the system. The process of creating a sandbox involves significant backend operations, including data copying and environment setup. Additionally, sandbox copy and setup resources are lower priority than synchronous changes occurring within sandbox environments.
- Sandbox creation queue: Salesforce allocates resources for sandbox creation based on a queue system to manage demand and ensure fair usage across all customers. Sandboxes are processed in a first-in-first-out (FIFO) manner, so your position in the queue affects when the copy is started.
- Relative demand: Demand for sandboxes peaks during Salesforce release transitions, which causes contention for sandbox resources (sandbox queue and system load).
- Size and complexity of data: Larger orgs with a high degree of customization, for example, more relationships between objects, take longer to copy.

## When is Quick Create or Quick Clone Used?

If you’re creating a Full sandbox from a production org hosted on a Hyperforce instance, your sandbox is created using the Quick Create technology based on availability. If you're cloning a Developer, Developer Pro, Partial, or Full sandbox hosted on a Hyperforce instance, your sandbox is cloned using the Quick Clone technology based on availability. The Quick Create and Quick Clone methods create or clone your sandbox faster than the legacy methods.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note To check if your production org is on Hyperforce, go to the Sandbox list page within Setup and check for the Hyperforce badge.

Because of resource limitations within the shared infrastructure, sandbox creation or cloning on Hyperforce instances can sometimes default to the legacy methods, rather than the faster Quick Create or Quick Clone methods. Salesforce Customer Support can’t override the method used for your sandbox.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_tip.png)

Tip To get rough estimates for sandbox copy times using the legacy methods, you can review sandboxes you created before October 2025.

## Best Practices for Sandbox Creation or Refresh

While Salesforce Customer Support can't expedite the sandbox creation process, you have several options that can help.

- Plan ahead and refresh as early as possible: Sandboxes aren’t guaranteed to complete by a certain time, so refreshing early means your sandbox is ready before it’s needed. You can refresh early and choose to activate later if you want to continue using the existing sandbox.
- Distribute timing of refreshes: Sandbox requests are processed in a first-in-first-out (FIFO) queue. We use different queues for different sizes of sandboxes, but two requests of the same type will back up behind each other.
- Update sandboxes instead of refreshing: An alternate option to refreshing is to update a sandbox using Metadata API or Bulk API so that you’re minimizing the updates to what you truly need.
- If you’re creating or cloning a sandbox on a non-Hyperforce instance, reduce the data copied to a minimal set using Sandbox Templates. The more data that is copied, the longer the refresh time.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)
    
    Note To check if your production org is on Hyperforce, go to the Sandbox list page within Setup and check for the Hyperforce badge.