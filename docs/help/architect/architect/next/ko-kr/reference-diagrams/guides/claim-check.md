---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 5cac34161149df67452dec0bae0f978f81072c874fa160e1759479bed1e53cb0
title: 청구 점검
collection: architect
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/architect/next/ko-kr/reference-diagrams/guides/claim-check.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/ko-kr/reference-diagrams/guide/claim-check.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 7a09c1bf2bfa0732944d933ee5e3ed2031f4e5cedb067e050300200b045030c0
products:
  - 참조 다이어그램
  - Architect Site Content Repo
---
# 청구 점검

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/reference-architectures/claim-check.webp" alt="클레임 검사 - 레코드가 수정될 때 게시되는 이벤트를 표시합니다. 이벤트의 메시지 본문은 별도의 데이터 저장소에 저장되고, 클레임 검사를 포함하는 머리글은 구독자에게 전달됩니다. 구독자는 필요한 경우 정보를 처리할 준비가 되면 클레임 검사를 사용하여 메시지 본문을 검색합니다.">

## 설명

다음 다이어그램은 청구 점검 패턴을 보여줍니다. 이 패턴은 레코드가 수정되면 이벤트 버스에 게시 및 이벤트를 표시합니다. 이벤트의 메시지 본문이 별도의 데이터 저장소에 저장되고 청구 확인이 포함된 머리글이 구독자에게 전달됩니다. 그러면 구독자가 청구 확인을 사용하여 정보를 처리할 준비가 되면 메시지 본문을 검색합니다.

## 다운로드 가능한 링크

- [루시드](https://lucid.app/lucidchart/editNewOrRegister/0699a470-11ca-4291-88d6-a6399142a1ca)
- [이미지](https://architect.salesforce.com/ns-assets/reference-architectures/claim-check.webp)
