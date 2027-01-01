---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7fcd3ab7fbfdd4bc160fbbefafa6f667f555f723ac5312c9aebbf01de140ca05
title: Set Instance and Root Product Premium Formulas on Simulator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_instance_and_root_product_premium_formulas_on_simulator_610533.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_instance_and_root_product_premium_formulas_on_simulator_610533.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d056f734efeceaf469506bb8ff01366d7cc77ffa671bd0396dd57831206cb577
description: Make sure your insurance product premiums take optional coverages into account by using rating procedures for coverages in combination with formulas on the root product Simulate tab.
products:
  - Insurance
release: "264"
---
# Set Instance and Root Product Premium Formulas on Simulator

Make sure your insurance product premiums take optional coverages into account by using rating procedures for coverages in combination with formulas on the root product Simulate tab.

1. Use your rating procedure to calculate premiums for all the coverages you plan to associate with a root product.
2. Set up a formula on the root product Simulate tab to calculate the premium for the insured item instance.
3. Set up a formula on the root product Simulate tab to calculate the total premium for the product.

When you set up the formulas for the insured item instance premium and total product premium on the root product Simulate tab, the Simulator accounts for optional coverages that the user selects and deselects, and it displays the correct amounts for the insured items instances and total premium.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note Instead of setting up formulas on the root product Simulate tab, you can set up your rating procedure to calculate the insured item instance premium and the total product premium. But this method does not take optional coverage selections into account, which means that the premiums don't display correctly on the UI for users.

## Insured Item Instance Premium and Exposure

When an insured item instance is a parent of another insured spec or coverage, it must have its own pricing formula or rating procedure. For example, some auto products allow multiple vehicles to be added to a single policy. This type of policy is structured so that each selected coverage is the child to a specific vehicle. Each insured vehicle comes with its own input characteristics and coverage selections, which affect the rating for that specific vehicle. To make sure each vehicle instance is calculated, add a pricing formula to the Auto insured item.

To add a pricing formula to an insured item, start the Simulate tab of the root product. For the insured item instance, enter a price formula for the instance into the Total Pricing Formula. This is the formula that takes the output of the rating procedure (coverages) and adds them up to create a total price for one insured item instance.

![Total Pricing Formula for an insured item instance](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/m-n/map_ratings_setinstanceformula.png)

To calculate and display the insurance company’s total exposure for this insured item instance, enter a variable or formula into the Total Insured Formula.

Add pricing formulas only to parent insured item specs. The pricing formula in a parent spec references the child specs of the parent. If an insured instance isn’t a parent to another product spec, there’s no reason to add a pricing formula.

If an insured item isn’t a parent spec and doesn’t contain a pricing formula, you can map the insured item spec to an output variable. Enter the appropriate output variable in the Pricing Source Mapping field of the product child item page. Don’t use the Pricing Formula field because entering the output variable there can cause issues with the rating procedure later.

## Root Product Premium and Exposure

For the root product, enter the formula that creates the total premium for the product. This is usually the sum of all instances of the insured item. Use the SUM() function with the insured item instance total premium formula.

For example, here's an insured item instance premium formula in the examples:

premiumBIPD + premiumCOLL + premiumCCD + premiumMED + premiumUM

The corresponding total root product premium formula is:

SUM(premiumBIPD + premiumCOLL + premiumCCD + premiumMED + premiumUM)

The SUM() formula takes arrays of each of the output variables in the insured item instance formula, sums each array, then sums up the total of all the arrays. Only the user-selected optional coverages will be included in the totals.

![Total Pricing Formula for a root product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/m-n/map_ratings_settotalpremium.png)

To calculate and display the total exposure the insurance company will carry for this policy, enter a variable or formula into the Total Insured Formula.