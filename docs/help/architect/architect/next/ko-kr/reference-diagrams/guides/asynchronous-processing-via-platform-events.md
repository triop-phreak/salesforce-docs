---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 26f49b9e947df23ce79baabe9f3a7f75861ce246ab7ddc688b4038457f18471f
title: 플랫폼 이벤트를 통한 비동기 처리
collection: architect
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/architect/next/ko-kr/reference-diagrams/guides/asynchronous-processing-via-platform-events.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/ko-kr/reference-diagrams/guide/asynchronous-processing-via-platform-events.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 595086b348da9596b519c1df6a3614f7fdab7b86a5ec7b42603bf6554f4c6796
products:
  - 참조 다이어그램
  - Architect Site Content Repo
---
# 플랫폼 이벤트를 통한 비동기 처리

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/reference-architectures/asynchronous-processing-via-platform-events.webp" alt="플랫폼 이벤트를 통한 비동기식 처리 - 비동기식 처리가 플랫폼 이벤트와 어떻게 작동하는지 보여줍니다. 버스에 게시된 이벤트는 게시 후 커밋을 통해 순서대로 전달되고 그 후 별도의 동기식 컨텍스트에서 플로에서 대량으로 처리됩니다.">

## 설명

이 다이어그램은 플랫폼 이벤트를 사용하는 비동기 처리를 위한 상호 작용 프로세스 플로를 보여주며, 이벤트가 광범위한 아키텍처 패턴의 일부로 이벤트 버스에 게시되는 방식을 보여줍니다. 이 패턴은 프로세스가 기본 트랜잭션을 차단하지 않고 다운스트림 작업을 트리거해야 하는 시나리오를 위해 설계되었으며, Salesforce가 비동기적으로 무거운 작업을 처리하도록 합니다.

## 다운로드 가능한 링크:

- [루시드](https://lucid.app/lucidchart/editNew/73e12d46-2c45-4d7c-bcf4-a2ca7596ed4c)
- [이미지](https://architect.salesforce.com/ns-assets/reference-architectures/asynchronous-processing-via-platform-events.webp)
