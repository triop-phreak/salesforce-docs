---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 94af170ac7ff4013fdd3557af7364163249e16abb5bb879e3a9ae486689e208c
title: 사이트에 대한 데이터에 질문(Ask Data) 사용 또는 사용 안 함
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/ask_data_enable.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/ask_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 744f622bb38c1b24f2a6a29459858e20479a3b6ec6ebda30a5b8535e4bffcaa5
description: 데이터에 질문(Ask Data) 및 메트릭의 중요 변경 내용
products:
  - Tableau Server
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사이트에 대한 데이터에 질문(Ask Data) 사용 또는 사용 안 함

**데이터에 질문(Ask Data) 및 메트릭의 중요 변경 내용**

Tableau의 데이터에 질문(Ask Data) 및 메트릭 기능은 Tableau Cloud 2024년 2월 및 Tableau Server 버전 2024.2에서 사용 중지되었습니다. Tableau는 자연어 기술의 발전으로 더 쉽게 데이터에 대해 질문하고 최신 변경 내용을 파악할 수 있도록 향상된 인터페이스를 개발하고 있습니다. 자세한 내용은 [Tableau AI와 Tableau Pulse가 데이터 경험을 재구성하는 방법(영문)](https://www.tableau.com/ko-kr/blog/tableau-pulse-and-tableau-gpt)을 참조하십시오.

데이터에 질문(Ask Data)은 기본적으로 사이트에 대해 사용되지만 Tableau 관리자는 이 기능을 사용하지 않도록 설정할 수 있습니다.

1. 일반 사이트 설정으로 이동합니다.
2. (Tableau Server만 해당) 웹 작성 섹션에서 사용자가 브라우저에서 통합 문서를 편집할 수 있도록 허용을 선택합니다.
3. 데이터에 질문의 가용성 섹션에서 다음 옵션 중에서 선택합니다.
    
    - 사용을 선택하면 모든 게시된 데이터 원본에 대한 데이터에 질문 렌즈를 만들 수 있습니다.
    - 사용 안 함을 선택하면 사이트 전체에서 데이터에 질문이 숨겨지지만 이전에 만든 렌즈에 대한 정보가 유지되므로 데이터에 질문을 다시 사용하도록 설정하는 경우 복원할 수 있습니다.

**참고**: 버전 2019.4.5부터 Tableau Server 관리자는 기본적으로 데이터에 질문을 사용하도록 설정할지 여부를 구성할 수 있습니다.