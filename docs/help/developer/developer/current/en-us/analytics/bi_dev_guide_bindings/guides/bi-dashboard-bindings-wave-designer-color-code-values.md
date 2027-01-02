---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 464955a1ca7cca7b27cf02be0454e0903252d26714404e01ee08b9cfd693be8e
title: Highlight Widget Values with Color Coding
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_bindings/guides/bi-dashboard-bindings-wave-designer-color-code-values.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-color-code-values.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e63707f6a2db7c26d6bbc83fb35338fb9543b0e14763bbe5e40785938d123c6
products:
  - CRM Analytics
---
# Highlight Widget Values with Color Coding

You can highlight content in a widget based on selections or results in other queries. For example, color code the values of number widgets based on thresholds to draw attention to low and high numbers.

Let’s say you want to change the colors of measures in three number widgets based on whether the numbers are high (green), medium (yellow), or low (red).

![The number widgets show green, yellow, and red measures.](https://developer.salesforce.com/docs/media/bi_dev_guide_bindings/bi_dashboard_conditional_format_number_widget.png)

In the dashboard JSON, compute the color based on the measure of each query with a `case` statement. Then apply the computed color to the `numberColor` field of each number widget.

```json
{
  "label": "Sales Overview",
  "state": {
    "gridLayouts": [...],
    "layouts": [],
    "steps": {
      "color_1": {
        "type": "aggregateflex",
        "visualizationParameters": {
          "options": {}
        },
        "query": {
          "pigql": "q = load \"Opportunity_Dataset\";\n
                    q = filter q by 'Region' == \"US\";\n
                    q = group q by all;\n
                    q = foreach q generate count() as 'count',
                        (case when count() \< 25000 then \\"#EE0A50\\"
                              when count() \< 50000 then \\"#F8CE00\\"
                              else \\"#0FD178\\" end) as 'color';\\n
                    q = limit q 2000;",
          "measures": [ [
            "count",
            "*",
            "count" ] ],
          "groups": [ "color" ],
          "measuresMap": {}
        },
	 "isFacet": true,
	 "useGlobal": true,
	 "isGlobal": false,
	 "datasets": [{
	   "name": "Opportunity_Dataset",
	    "url": "/services/data/v38.0/wave/datasets/0Fbx000000000KLCAY",
	    "id": "0Fbx000000000KLCAY"
        }]
      },
      "color_2": {
        "type": "aggregateflex",
        "visualizationParameters": {
          "options": {}
        },
        "query": {
          "pigql": "q = load \"Opportunity_Dataset\";\n
                    q = filter q by 'Region' == \"AP\";\n
                    q = group q by all;\n
                    q = foreach q generate count() as 'count',
                        (case when count() \< 25000 then \\"#EE0A50\\"
                              when count() \< 50000 then \\"#F8CE00\\"
                              else \\"#0FD178\\" end) as 'color';\\n
                    q = limit q 2000;",
          "measures": [ [
  	   "count",
  	   "*",
  	   "count"
          ] ],
          "groups": [ "color" ],
          "measuresMap": {}
        },
        "isFacet": true,
        "useGlobal": true,
        "isGlobal": false,
        "datasets": [{
          "name": "Opportunity_Dataset",
          "url": "/services/data/v38.0/wave/datasets/0Fbx000000000KLCAY",
          "id": "0Fbx000000000KLCAY"
        }]
      },
      "color_3": {
        "type": "aggregateflex",
        "visualizationParameters": {
          "options": {}
        },
        "query": {
          "pigql": "q = load \"Opportunity_Dataset\";\n
                    q = filter q by 'Region' == \"EU\";\n
                    q = group q by all;\n
                    q = foreach q generate count() as 'count',
                        (case when count() \< 25000 then \\"#EE0A50\\"
                              when count() \< 50000 then \\"#F8CE00\\"
                              else \\"#0FD178\\" end) as 'color';\\n
                    q = limit q 2000;",
          "measures": [ [
            "count",
            "*",
            "count"
          ] ],
          "groups": [ "color" ],
          "measuresMap": {}
        },
        "isFacet": true,
        "useGlobal": true,
        "isGlobal": false,
        "datasets": [{
          "name": "Opportunity_Dataset",
          "url": "/services/data/v38.0/wave/datasets/0Fbx000000000KLCAY",
          "id": "0Fbx000000000KLCAY"
        }]
      }
    },
    "widgetStyle": {...},
    "widgets": {
      "number_5": {
        "type": "number",
        "parameters": {
          "step": "color_1",
          "measureField": "count",
          "textAlignment": "right",
          "compact": false,
          "exploreLink": true,
          "titleColor": "#335779",
          "titleSize": 14,
          "numberColor": "{{cell(color_1.result, 0, \\"color\\").asString()}}",
          "numberSize": 32,
          "title": "Opp Count (United States)"
        }
      },
      "number_6": {
        "type": "number",
        "parameters": {
          "step": "color_2",
          "measureField": "count",
          "textAlignment": "right",
          "compact": false,
          "exploreLink": true,
          "titleColor": "#335779",
          "titleSize": 14,
          "numberColor": "{{cell(color_2.result, 0, \\"color\\").asString()}}",
          "numberSize": 32,
          "title": "Opp Count (Asia Pacific)"
        }
      },
      "number_7": {
        "type": "number",
        "parameters": {
          "step": "color_3",
          "measureField": "count",
          "textAlignment": "right",
          "compact": false,
          "exploreLink": true,
          "titleColor": "#335779",
          "titleSize": 14,
          "numberColor": "{{cell(color_3.result, 0, \\"color\\").asString()}}",
          "numberSize": 32,
          "title": "Opp Count (Europe)"
        }
      }
    }
  },
  "datasets": [...]
}
```
