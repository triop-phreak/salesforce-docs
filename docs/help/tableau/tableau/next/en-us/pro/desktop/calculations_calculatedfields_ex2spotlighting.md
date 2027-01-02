---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d5d48bae4383daa2b1441f30a914c261af7bd3bcaf62be54576023f7daf09a7
title: Example - Spotlighting Using Calculations
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/pro/desktop/calculations_calculatedfields_ex2spotlighting.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/en-us/calculations_calculatedfields_ex2spotlighting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4f7914733d16e6bc7b992423920d1efdbb7535f6508733239e19d65214caa5b
description: Example of using a calculation to spotlight discrete thresholds, such as color-coding sales.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Skip to main content](#main-content)

# Example - Spotlighting Using Calculations

Spotlighting is a technique for showing discrete thresholds based on the values of a measure. For instance, you might want to color-code sales so that those over 10,000 appear green and those below 10,000 appear red. A spotlighting calculation is just a special case of a calculation that results in a discrete measure. A discrete measure is a calculation that is a dependent variable (and therefore a measure), but which results in a discrete result (as opposed to a continuous result). Thus the name discrete measure. Here is an example:

![Calculation dialog showing a formula that uses the IIF function to check whether a condition is met, and returns one value if true, another value if false, and an optional third value or NULL if unknown.](/tableau/next/en-us/pro/desktop/en-us/Img/calc_spotlight1.png)

The formula in this example defines a discrete measure named Sales Spotlight. Discrete measures always appear with a blue abc icon in the Data pane. Sales Spotlight is classified as a measure in Tableau because it is a function of another measure; it is discrete because it produces discrete values ("Good" and "Bad"). Here is an example of this categorical measure in use:

![A table in a viz showing sales for various categories and sub-categories across three segments: consumer, corporate, and home office.](/tableau/next/en-us/pro/desktop/en-us/Img/calc_spotlight2.png)

Here, Sales Spotlight is on Color in the Marks card. It appears with the AGG prefix because it is an aggregate calculation. Values above 10,000 and below 10,000 are assigned different colors.