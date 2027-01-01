---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 116be8d12a13b0eb2b3e0356832e7a1d67fb459df356c1ed58ae25e12ae5842b
title: Site User Visibility Best Practices for Guest Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_user_visibility_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_user_visibility_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01061b404185ba33ac46c3308658acb5a5c3ca5ca33f2e780d48a030426d6aeb
description: Site members and guest users must often see one another in a public setting. Guest user visibility is useful when you implement a public forum, like a self-service community, or build a public-facing app, like ideas. Keep these guest user visibility practices and considerations in mind when setting up your public-facing forum or site.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Site User Visibility Best Practices for Guest Users

Site members and guest users must often see one another in a public setting. Guest user visibility is useful when you implement a public forum, like a self-service community, or build a public-facing app, like ideas. Keep these guest user visibility practices and considerations in mind when setting up your public-facing forum or site.

- Protect the identity of your most active users by hiding the Knowledgeable Users and Reputation Leaderboard components using audience targeting in Experience Builder.
- Never use the View All Users permission to give guest users visibility to other users.
- The Site User Visibility setting doesn’t control guest user visibility. Guest user visibility is done on a [community-by-community basis](https://help.salesforce.com/articleView?id=networks_community_user_visibility.htm&language=en_US).
- To give user visibility to site users, enable **See other members of this site** on a [site-by-site basis](https://help.salesforce.com/articleView?id=networks_community_user_visibility.htm&language=en_US).
- If your community or forum must remain private, don’t use the Site User Visibility setting. This setting shows authenticated users to guest users. Instead, use sharing rules or sharing sets on the user record to open up user visibility where needed.
- Consider using nicknames to protect the identity of your site’s members.
- Review the user profile page layout, and restrict exposed fields to a minimum.