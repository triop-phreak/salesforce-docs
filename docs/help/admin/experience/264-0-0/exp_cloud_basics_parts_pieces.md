---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a0dd857a26a586e2bb97eba3a19622a9e5c8137bb6bd28644ca6ccff70ce169
title: Building Blocks of a Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/exp_cloud_basics_parts_pieces.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_parts_pieces.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f775c9cfbc2f5309af4053d88b7067e5d8ad8c3d12f42275e59a197b54ab821
description: An Experience Cloud site is composed of several layers that work together. Each layer contributes specific types of content and data. To help you understand how the pieces work together, let’s divide the components into major categories and discuss how they influence one another
products:
  - Experiences
release: "264"
---
# Building Blocks of a Site

An Experience Cloud site is composed of several layers that work together. Each layer contributes specific types of content and data. To help you understand how the pieces work together, let’s divide the components into major categories and discuss how they influence one another

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Salesforce Platform

Experience Cloud relies on the elements that you’ve created in your primary Salesforce org—all the applications that make up the Customer 360 platform, such as Commerce Cloud, Service Cloud, Sales Cloud, and Mulesoft. When you set up your org, you create users, profiles, and records that contain different types of data. You use all that data to power and populate your Experience Cloud site.

You can use platform services built on Salesforce with your Experience Cloud sites. When we say platform services, we mean tools that are built on the Salesforce platform and can be used with many Salesforce products, including Experience Cloud. They aren’t tools that necessarily exist within the framework of Experience Cloud. For instance, you can use Flow Builder, Process Builder, or Apex triggers and classes with your site.

Salesforce CMS (Content Management System) is a Lightning app where you can create, store, and manage all your content. Built on your Salesforce org, it exists outside of your site and provides a shared resource that you can use across multiple apps and sites. From that single location you can pull content into many sites and apps without having to recreate and manage the content.

## Security

Your site is often the face of your company, useful for communicating with many types of users. To address complex access needs, you need a tailored approach to security and scale. The security settings are managed in several places, and some affect all sites while others are site-specific. Most settings are found in three separate locations: the Settings area in Experience Builder, user permissions in your Salesforce org, and your overall settings for Experience Cloud in Salesforce Setup.

## Presentation

The presentation layer is where all the pieces come together and includes the Experience Builder templates and components. You can choose how your site displays to your audience and address accessibility concerns. Experience Builder components often draw from your Salesforce org to populate data and process actions taken by your users. Your personalization and security settings dictate what your users see and how they can interact with your site.

## Analytics

When your site is live, you want to understand how users are interacting with it and how you can improve it. Using the Dashboard and Moderation tiles in Experience Workspaces, you can supervise your content and track user data with reports and dashboards. However, the analytics tools built on Experience Cloud are limited. To fully maintain the health of your site and deeply understand user interaction, we suggest implementing tools like Google Analytics or other third-party scripts.