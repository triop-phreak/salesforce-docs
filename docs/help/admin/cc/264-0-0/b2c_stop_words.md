---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 902487602a0df2cdae4f236f1c2dcec758edd065336921f130124d2e24a787bc
title: Stop Words
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_stop_words.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_stop_words.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9dd1188f4d80a508511f620d262faf543c1e1fc7956450108e9e626a56eabae
description: Stop words aren’t indexed in B2C Commerce and therefore are ignored when they’re entered in a query. These are words that don't influence the result of a search query, such as articles and prepositions (a, an, the, in, on, for). This has a significant effect on the size of the index and the efficiency of the search result.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Stop Words

Stop words aren’t indexed in B2C Commerce and therefore are ignored when they’re entered in a query. These are words that don't influence the result of a search query, such as articles and prepositions (a, an, the, in, on, for). This has a significant effect on the size of the index and the efficiency of the search result.

Common Stop Words: a, an, and, are, as, at, be, but, by, for, if, in, into, is, it, no, not, of, on, or, s, such, t, that, the, their, then, there, these, they, this, to, was, will, with, x

While common stop words don't greatly impact the meaning of a search, there can be exceptions to this for some merchandisers. For example, if you were doing a search on movie titles, `The Natural` is a different movie than `A Natural`. Consider carefully what words Safely prevent from being indexed.

Import and export stop words as part of an index definition file.