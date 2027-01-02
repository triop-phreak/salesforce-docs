---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32fbe79f41e8ba2140b4fc7f4cf7a3bc528d76d3239046899bb14a24a5281e0b
title: Trialforce Key Concepts and Relationships
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/trialforce-conceptual-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/trialforce-conceptual-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 639f1a35180fe3cfc6216aa8357cd58bd6f933bc9c8d32d454bb67109d59f658
products:
  - AppExchange
---

# Trialforce Key Concepts and Relationships

A Trialforce setup consists of a Trialforce management org, Trialforce source orgs, and Trialforce templates. Before you set up Trialforce, learn how these parts work together to deliver trials of your AgentExchange solution.

## Key Concepts

- Trialforce Management Organization

    - : A Trialforce management org (TMO) is the starting point for creating trials with Trialforce. You perform these tasks in your TMO.

      -   Create one or more Trialforce source orgs.
      -   Define templates for custom branding.

 - Trialforce Source Organization

    - : A Trialforce source org (TSO) is used to create Trialforce templates, which are used to provision trial orgs. You perform these tasks in your TSO.

      -   Install your solution, and add sample data.
      -   Configure the TSO as you want customers to experience it.
      -   Optionally, specify custom branding using templates.
      -   Create one or more Trialforce templates.

 - Trialforce Template

    - : A Trialforce template is an approximate snapshot, not exact copy, of your TSO. The template defines the trial org that’s provisioned when a customer signs up for a trial. Trialforce templates are also used to generate trial orgs using the SignupRequest API and create demo orgs from the Environment Hub. You create a template after you install and configure a solution in your TSO. You can create Trialforce templates only if the TSO is a trial org.



## Relationships Between Trialforce Org Types

The TMO, TSOs, and Trialforce templates have a hierarchical relationship.

![Trialforce hierarchy diagram showing the relationships between organizations used to set up Trialforce.](https://developer.salesforce.com/docs/media/trialforce_hierarchy.png)

The TMO sits at the top of the hierarchy. You can create multiple TSOs from the same TMO. Likewise, you can create multiple Trialforce templates from the same TSO. After you add a Trialforce template to your AgentExchange listing, the template is used to provision trial orgs for customers.

We recommend that you have one TMO for your company, one TSO for each solution that you offer, and one Trialforce template for each solution version. This configuration makes it easier to maintain and update your trials. Each time you change something, such as the version, its branding, or a configuration detail in the trial org, you change only one level in the hierarchy.

Let’s explore these relationships in an example.


## Example
Your company offers two solutions, Appy’s e-Signatures and Codey’s Maps. From your TMO, you create two TSOs—one for Appy’s e-Signatures and another for Codey’s Maps. Using the Appy’s e-Signatures TSO, you create a Trialforce template and connect it to the related AgentExchange listing. You repeat the process for Codey’s Maps.

Sometime later, you add a feature to Codey’s Maps and create a new solution version. In the existing Codey’s Map’s TSO, you install the latest solution version and create an updated Trialforce template. Then you update the Codey’s Maps listing with the new Trialforce template so that customers can experience the feature.

## Trial Delivery Options with Trialforce

After you configure your TMO, TSO, and Trialforce template, you choose how to provide trials to prospective customers.

-   AgentExchange: Customers start trials on your AgentExchange listing. This approach has the fewest configuration steps and is the fastest way to deliver a trial.
-   SignupRequest API: Customers start trials from your website using a branded signup form. This approach allows for advanced customization and gives you full control of the signup process.

