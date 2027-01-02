---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0d2f53de73ab9d5bdeb4ef337066b995a83bbfaa21f62b7a36b1800cc3058067
title: 데이터에 질문(Ask Data)에서 비주얼리제이션 내장 및 저장
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/ask_data_share.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/ask_data_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0d3b5298cd2b7f9cce83b2e0813c9cec4286ededcd36ed2ca6ff012875dc569e
description: 데이터에 질문(Ask Data) 및 메트릭의 중요 변경 내용
products:
  - Tableau Server
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터에 질문(Ask Data)에서 비주얼리제이션 내장 및 저장

**데이터에 질문(Ask Data) 및 메트릭의 중요 변경 내용**

Tableau의 데이터에 질문(Ask Data) 및 메트릭 기능은 Tableau Cloud 2024년 2월 및 Tableau Server 버전 2024.2에서 사용 중지되었습니다. Tableau는 자연어 기술의 발전으로 더 쉽게 데이터에 대해 질문하고 최신 변경 내용을 파악할 수 있도록 향상된 인터페이스를 개발하고 있습니다. 자세한 내용은 [Tableau AI와 Tableau Pulse가 데이터 경험을 재구성하는 방법(영문)](https://www.tableau.com/ko-kr/blog/tableau-pulse-and-tableau-gpt)을 참조하십시오.

Tableau Creator인 경우 [데이터에 질문(Ask Data)으로 비주얼리제이션을 만든](https://help.tableau.com/current/pro/desktop/ko-kr/ask_data.htm) 후 이를 내장 및 저장할 수 있습니다.

## 웹 페이지에 데이터에 질문(Ask Data) 렌즈 내장

데이터에 질문(Ask Data) 렌즈로 질문을 하면 툴바에 내장 코드 아이콘이 나타납니다. 이 아이콘을 클릭하면 웹 페이지에 통합할 수 있는 코드가 복사됩니다.

![대시보드의 일부에서 내장 아이콘이 하이라이트되어 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_embed.png)

렌즈가 내장된 웹 페이지를 로드하면 비주얼리제이션 없이 렌즈가 열리고 사용자의 질문을 기다리는 상태가 됩니다.

웹 페이지에 내장된 렌즈를 보려면 사용자에게 렌즈에 연결할 수 있는 Tableau 라이선스와 사용 권한이 있어야 합니다. 웹 페이지에서 Tableau Cloud 또는 Tableau Server 인터페이스에서 하는 것처럼 데이터에 질문과 상호 작용할 수 있지만 결과 비주얼리제이션을 저장할 수는 없습니다.

## 새 통합 문서에 비주얼리제이션 저장

데이터에 질문(Ask Data)에서 비주얼리제이션을 저장하여 통합 문서의 다른 Tableau 뷰 및 대시보드와 결합함으로써 Tableau의 모든 데이터 분석 및 비주얼리제이션 도구에 액세스할 수 있습니다.

**팁:** 대화형 데이터에 질문(Ask Data) 환경을 최종 비주얼리제이션이 아닌 통합 문서에 통합하려면 [대시보드에 데이터에 질문 렌즈 추가](https://help.tableau.com/current/pro/desktop/ko-kr/ask_data_lenses.htm#Add)를 참조하십시오.

1. 비주얼리제이션 위에서 저장 아이콘 ![저장 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/ask_data_save_icon.png)을 클릭하고, 비주얼리제이션을 처음으로 저장하는 경우 다른 이름으로 저장을 선택하거나 이전에 저장한 버전을 덮어쓰려는 경우 저장을 선택합니다.
2. 다른 이름으로 저장을 선택하는 경우 액세스 권한이 없는 사용자가 비주얼리제이션을 볼 수 있도록 하려면 데이터 원본에 대한 암호 내장을 선택합니다.
    
    저장된 통합 문서로 빠르게 이동하려면 저장 아이콘을 다시 클릭하고 통합 문서 편집을 선택합니다.