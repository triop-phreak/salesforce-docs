---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15c27115cbd2cba294633d738426ee39134718fbdc858ddeba16d99a98018093
title: CSS Overrides Migration for the Reputation Leaderboard Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-reputation-leaderboard-css.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-reputation-leaderboard-css.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8eb50c4382997e0e919731395c30ae0e933cc711c4ffa579f55d1a0e0fd0f17e
products:
  - Experiences
---



# CSS Overrides Migration for the Reputation Leaderboard Component

If you plan to continue using custom CSS overrides, migrate them forward after you update the template.


This topic identifies selector changes.

**note:** -   Use custom CSS sparingly since template updates don’t always support customizations.
-   Custom CSS is now shared across all your site pages. If you used custom CSS for Login pages, copy it and close the CSS editor. Then navigate to a non-Login page, reopen the editor, and add the custom CSS.


## Full Reputation Leaderboard

|Previous Selector|New Selector|
|-----------------|------------|
|`.forceCommunityReputationLeaderboard.leaderboard`|`.comm-leaderboard`|

## Reputation Leaderboard Row

|Previous Selector|New Selector|
|-----------------|------------|
|`.forceCommunityReputationLeaderboardRow`|`.comm-leaderboard li`|
|`.forceCommunityReputationLeaderboardRow`   `.comm-leaderboard li`|`.comm-leaderboard .comm-leaderboard__item`|

## User Info Column

|Previous Selector|New Selector|
|-----------------|------------|
|`.forceCommunityReputationLeaderboard .pointsAndLevels` `.forceCommunityReputationLeaderboard .userInfoCol`|`.comm-leaderboard .slds-media__body`|

## Reputation Points Column

|Previous Selector|New Selector|
|-----------------|------------|
|`.forceCommunityReputationLeaderboard .reputationCol`|`.comm-leaderboard__points-column`|

## Title

|Previous Selector|New Selector|
|-----------------|------------|
|`.forceCommunityReputationLeaderboard .title`|`.comm-leaderboard h2`|


## User Level Name

|Previous Selector|New Selector|
|-----------------|------------|
|`.forceCommunityReputationLeaderboard .reputationLevelName`|`.comm-leaderboard__level-name`|

## User Reputation Level Image

|Previous Selector|New Selector|
|-----------------|------------|
|`.forceCommunityReputationLeaderboard .reputationLevelImage`|`.comm-leaderboard .slds-media__body .slds-icon_small`|

## Username in User

|Previous Selector|New Selector|
|-----------------|------------|
|`.forceCommunityReputationLeaderboard .userName`|`.comm-leaderboard__user-name`|

## User Photo in User

|Previous Selector|New Selector|
|-----------------|------------|
|`.forceCommunityReputationLeaderboard .userPhoto`|`.comm-leaderboard .slds-media__figure`|

## User Points in Reputation Levels

|Previous Selector|New Selector|
|-----------------|------------|
|`.forceCommunityReputationLeaderboard reputationPointsNumber`.|`.comm-leaderboard__points`|

## User Points Word in Reputation Levels

|Previous Selector|New Selector|
|-----------------|------------|
|`.forceCommunityReputationLeaderboard .reputationPointsWord`.|`.comm-leaderboard__points-word`|

