---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c82235df345eb9b82ea6a7c7001ece4ff61d5058ebda262b9b0ef939c6b3385
title: Compound Words
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_compound_words.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_compound_words.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ddc52f08d017a8b6982fad04ada2770ae196a39b0168a7133f9018a0717cbbc
description: A compound word is a query term that a customer can enter as a single term or a phrase. If a compound word appears in a search phrase as a single term, it's automatically split. B2C Commerce treats each part of the split word as a separate search term.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Compound Words

A compound word is a query term that a customer can enter as a single term or a phrase. If a compound word appears in a search phrase as a single term, it's automatically split. B2C Commerce treats each part of the split word as a separate search term.

The order in which compound words are processed is designed to let the most specific rule override less specific rules. Compound words without wildcards are processed first, from the rules with the smallest number of words to the largest. After this compound words with wildcards are processed, from the smallest to largest number of words in the rule.

Multi-word search terms can be configured as either compound words or common phrases. For example, "t-shirt" is configured as a compound word and "x-mas" is often configured as a common phrase. Compound Words aren’t necessarily hyphenated when the customer searches for them. Hyphens are only used when configuring the term so that B2C Commerce can recognize them. The difference between compound words and common phrases is how they’re processed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Unlike synonyms, enter compound words exactly. For example, enter singular and plural compound words separately.

When you create a compound word, rebuild the Synonym index for it to appear in the storefront.

You can also configure phrases using quotes, single compound words, or multiple compound words using wildcards.

## Simple Compound Words

A simple compound word must include a hyphen (-) and there must be more than one character on each side of the hyphen.

The following are valid compound word definitions:

```
 work-shirt , ice-cream 
```

The following definitions result in only the term after the hyphen being searched:

```
 t-shirt , x-mas, 1-türig 
```

## Using Wildcards

A compound word definition can only contain one wildcard. The wildcard must have at least three other characters with it: a hyphen and two characters.

The following are valid compound word definitions:

```
*-kleid , herren-* , herren-*-hose 
```

The following definitions are invalid:

```
* , *-* , *-herren-*  herren-*-* 
```

## Using Phrases

Compound word phrases are enclosed in quotes and require that both terms be found in a searchable attribute. Wildcards aren’t allowed in search phrases. Phrases require a hyphen to be valid.

For example, if you configure `"work-shirt"` then both `work` and `shirt` must appear in a searchable attribute for the product to be returned as a search result.

`The following are valid compound word definitions:`

```
"cheese-cake" , "digital-camera" 
```

The following definitions are invalid:

```
"ice cream" , "*-shirt" 
```

## Using Synonyms with Compound Words

When a compound word is split into its component parts, any synonyms configured for each individual term apply.

For example, if the following is true:

- herrenhose is a German compound word.
- maennerhose isn't a German compound word
- herren and maenner are synonyms
- \*-hose is specified as a compound word rule

Then any of the following user searches:

- Maennerhose
- Herrenhose
- Hose Herren
- Maenner-Hose

Return the following products:

- "Hose fuer Maenner"
- "Hose fuer Herren"
- "Herrenhose"
- "Maennerhose"