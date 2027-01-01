---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdec808f810a53b25a29e2c46ba3d801e701a370f305fb708c6727fcaef45932
title: Compare Process Variants
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_visualize_example_compare_variants.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_visualize_example_compare_variants.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6272331f6861df37bb10fbb84abdd6c5ba0b7b88900d29f2c2dee5b724b3abc8
description: Compare two filtered subsets of your process side by side to understand the differences between fast and slow cases, compliant and non-compliant cases, or any other meaningful grouping.
products:
  - Data 360
release: "264"
---
# Compare Process Variants

Compare two filtered subsets of your process side by side to understand the differences between fast and slow cases, compliant and non-compliant cases, or any other meaningful grouping.

A case variant is a distinct sequence of activities observed in one or more cases. Comparing variants helps you understand why some cases perform better than others. For example, you can compare cases that completed within their service level agreement (SLA) against those cases that didn't, then look at the process maps for each group to identify what's different.

You can compare variants by opening two event logs side by side in Process discoverer, or by using the Variant comparator, which overlays both process maps in a single view with color-coded differences.

1. Create a filtered log for the first variant.
    1. Open your event log in **Process discoverer** and apply a filter that defines the first group—for example, cases with duration less than 14 days.
    2. Click **Save** and select **Save filtered log**.
    3. Enter a descriptive name, such as "Fast cases," and click **OK**.
        
        The filtered log saves to the same workspace folder as the original log.
2. Create a filtered log for the second variant.
    1. Return to the full log and apply a filter for the second group—for example, cases with duration greater than 14 days.
    2. Click **Save** > **Save filtered log**, enter a name such as "Slow cases," and click **OK**.
3. Compare the two variants in the Variant Comparator.
    1. In the Apromore Portal, select both filtered logs.
    2. Right-click and select **Compare variants**.
        
        The Variant Comparator opens and shows both process maps overlaid in a single view. Activities and transitions unique to the first variant appear in one color, those unique to the second variant appear in another color, and shared elements appear in gray.
4. Review the summary statistics for each variant.
    
    The Variant Comparator shows case counts, activity instance counts, and temporal statistics—such as average case duration—for each variant side by side. A higher activity instance count in the slower variant relative to its case count typically indicates more rework.
5. Switch to the duration overlay to identify slow transitions unique to one variant.
    1. In the **Overlay** section, select **Duration** and select **Average**.
    2. Adjust the abstraction sliders to reveal the slowest transitions.
        
        Transitions that appear only in the slow variant and carry high waiting times are visible candidates for process improvement.
6. Analyze the differences between the two variants.
    
    Look for activities or paths that appear in one variant but not the other, or that have significantly different durations. These differences often reveal the root cause of performance gaps between the two groups.