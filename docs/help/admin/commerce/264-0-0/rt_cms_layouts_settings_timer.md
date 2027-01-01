---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c49da50f7a58972b7f133452d288ed3019bc72625632e3de56196c40a93d078
title: Set Up a Countdown Timer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_settings_timer.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_settings_timer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9636f7957851a68f778931a2f94ae2635c28112112d200f9078f8b61b298c04
description: Add a Countdown Timer to any cell in the Point of Sale Layout Editor to visually track time until a future date. Customize the appearance and format to fit your design needs, ensuring users stay informed and engaged.
products:
  - Commerce
release: "264"
---
# Set Up a Countdown Timer

Add a Countdown Timer to any cell in the Point of Sale Layout Editor to visually track time until a future date. Customize the appearance and format to fit your design needs, ensuring users stay informed and engaged.

## Create a Countdown Timer

In the Layout Editor, you can create a timer on top of a cell by launching the timer configuration window.

1. In CMS, go to **Apps** | **All**.
2. Edit a selected app config.
3. Select a cell.
4. Expand **Cell Overlays** in the toolbar on the right.
5. Select **Timer**.
    
    These settings can be customized:
    
    Expiry Time
    
    The end time of the countdown.
    
    iOS Font
    
    The font style for iOS devices.
    
    Font Size
    
    The font size.
    
    Color
    
    The color of the countdown.
    
    Background Color
    
    The background color of the countdown.
    
    Display Text Format
    
    The display text format (e.g., HH:MM:SS).
    
    Timer is Expired Text
    
    The text to be displayed when the countdown expires.

## Configure the Display Text Format

The display format of the countdown timer is a string that can contain these substitutions:

 
| Variable Substitutions |   |
| --- | --- |
| %D | \= number of days |
| %H | \= number of hours (0 - XX) |
| %HH | \= number of hours (00 - XX) |
| %M | \= number of minutes (0 - XX) |
| %MM | \= number of minutes (00 - XX) |
| %S | \= number of seconds (0 - XX) |
| %SS | \= number of seconds (00 - XX) |
| %DL\[plural,singular\] | \= day / days |
| %HL\[plural,singular\] | \= hours / hour |
| %ML\[plural,singular\] | \= minute / minutes |
| %SL\[plural,singular\] | \= second / seconds |
| %XX | \= only show the highest granularity label definition |

![Example 1: Countdown Clock](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_example.png)

Example 1: Countdown Clock

Display text format: %HH:%MM:%SS

The countdown clock is the default behavior if no display text format is specified. The clock is updated each second and shows the number of hours, minutes, and seconds remaining. ![A countdown clock on the a bag of the week offer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_settings_timer_example1.png)

**Example 2: Show Highest Timeframe Only**

Display text format: Only %XX %DL\[days,day\]%HL\[hours,hour\]%ML\[minutes,minute\]%SL\[seconds,second\] left

In this use case, the goal is to show the number of days remaining until there is less than one day. Then the number of hours will show until there is less than one hour. Finally, the number of minutes and seconds will be shown until the expiration date is reached. ![A countdown timer on a bag of the week offer showing the remaining time in days.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_settings_timer_example2.png)

## Expired Timer Behavior

After the expiration date has passed, if a "Timer is Expired Text" has been configured, then this text string will be shown. Otherwise, the timer will be removed from the UI. Note that in the CMS, "Timer Expired" will be shown so that the user knows that the cell was configured as a timer.