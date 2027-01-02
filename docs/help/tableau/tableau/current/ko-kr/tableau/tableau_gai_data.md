---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc7586ef92421f6de1942249c325f7bed4dd63599035083fdcb236a873494dbd
title: Tableau의 AI 및 데이터 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/tableau/tableau_gai_data.md
canonical_url: https://help.tableau.com/current/tableau/ko-kr/tableau_gai_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 979725618286f909c2fde5b29847a1e9ebc199fa592b65379938c105c834e366
description: Details what customer data each AI in Tableau feature sends to the generative AI model and how it is used.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau의 AI 및 데이터 사용

Tableau의 AI는 데이터를 기반으로 구축됩니다.Tableau 고객은 AI를 사용하도록 설정한 기능에서 어떤 데이터가 사용되고 있는지 파악하는 것이 중요합니다.

다음 표에는 [MSA(주요 서비스 계약)](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Salesforce_MSA.pdf)에 정의된 대로 고객이 당사 서비스에 제출한 데이터인 고객 데이터 그리고 사용자와 Tableau의 상호 작용과 관련된 데이터인 사용 현황 데이터가 모두 나열되어 있습니다.

Tableau의 AI를 사용하는 기능에 제출된 데이터는 서비스 및 기능을 개선하거나 추가 비용 없이 액세스할 수 있는 새로운 기능을 개발하는 데 사용될 수 있습니다.

**참고**: 다음 목록의 기능은 여러 Tableau 고객에 걸쳐 집계된 익명 추세를 찾는 모델인 글로벌 모델을 사용하지 않습니다.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><td><b>제품</b></td><td><b>기능</b></td><td><b>사용된 데이터</b></td><td><b>사용된 생성형 AI 모델</b></td></tr><tr><td>Tableau Cloud</td><td>Pulse의 Tableau Agent<p>Tableau Pulse 인사이트 요약</p></td><td><p>메트릭 정의.여기에는 측정값, 시간 차원, 집계, 조정 가능한 차원 필터, 통화 단위 및 사용자 지정 단위 이름이 포함됩니다.</p><p>Tableau Pulse 메트릭을 만드는 데 사용되는 게시된 데이터 원본에서 고객이 제공하는 데이터.AI 컨텍스트를 개선하기 위해 게시된 데이터 원본 메타데이터가 사용되지는 않습니다.</p><p>Tableau Pulse에서 메트릭 정의를 만들 때 고객이 제공하는 데이터.</p><p>위 데이터의 조합에서 도출된 통계적 인사이트.</p></td><td><p>Azure OpenAI</p><p>(모델 지원은 지역에 따라 다름)</p></td></tr><tr><td>Tableau Cloud, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Server</td><td>Tableau Agent 지원의 비주얼리제이션 작성</td><td>Tableau Agent 텍스트 상자에 고객이 입력하는 질문.<p>Tableau Agent에서 사용되는 데이터 원본의 메타데이터 설명</p><p>캡션, 설명(비주얼리제이션 생성에만 사용됨), 역할, 필드 유형, 데이터 유형, 기본 집계, 계산 수식, 필드 테이블 이름 및 비주얼리제이션의 필드 배치를 포함한 데이터 원본의 필드.</p><p>ID 또는 이름, LUID 및 유효한 계산 함수와 같은 데이터 원본 메타데이터.</p><p>Tableau Agent에서 사용되는 데이터 원본의 데이터 샘플링(1000개 이하의 고유 값).</p></td><td><p>Tableau Cloud: Azure OpenAI</p><p>Tableau Server: OpenAI, Azure OpenAI, 사용자 지정 게이트웨이(모델 무관)</p></td></tr><tr><td>Tableau Cloud, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Server</td><td>Tableau Agent - <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>의 비주얼리제이션 작성에서 AI 지원 색상표</td><td><p>고객이 텍스트 상자에 입력하는 색상표 설명.</p><p>색상표 유형(범주형, 다중 또는 단일).</p></td><td><p>Tableau Cloud: Azure Open AI</p><p>Tableau Server: OpenAI, Azure OpenAI, 사용자 지정 게이트웨이(모델 무관)</p></td></tr><tr><td>Tableau Cloud, Tableau Server(버전 2026.3 이상)</td><td><p>대시보드의 Tableau Agent - 대시보드 요약, 인사이트 및 데이터 질문에 대한 답변 생성.</p><p><span class="note"><b>참고</b>: Tableau Server에서 대시보드의 Tableau Agent는 현재 베타 버전입니다.</span></p></td><td><p>대시보드 개요:</p><ul><li><p>대시보드의 이미지(base64로 인코딩된 문자열 형식).</p></li><li><p>대시보드 메타데이터.여기에는 대시보드 제목 및 시트 메타데이터 목록(시트 ID, 시트 제목, 데이터 원본 LUID)이 포함됩니다.</p></li></ul><p>대시보드 인사이트:</p><ul><li><p>대시보드의 이미지(base64로 인코딩된 문자열 형식).</p></li><li><p>데이터 가이드 이상값.여기에는 차원 캡션, 서식이 지정된 측정값, 측정값 캡션 및 도구 설명(작성자가 사용하도록 설정한 경우) 목록이 포함됩니다.</p></li><li><p>Pulse 인사이트.여기에는 인사이트 텍스트(측정값 및 차원 이름과 값) 및 대시보드 메타데이터(예: 대시보드 제목 및 시트 메타데이터 목록(시트 ID, 시트 제목, 데이터 원본 LUID))가 포함됩니다.</p></li></ul><p>대시보드 Q&amp;A:</p><ul><li><p>대시보드에 적용되는 필터 이름 및 값.여기에는 범주별 선택, 숫자 범위, 날짜 범위, 와일드카드 패턴 및 와일드카드 패턴이 적용되는 시트의 이름이 포함될 수 있습니다.</p></li><li><p>테이블과 열 이름, 열 데이터 유형, 열 설명, 테이블 관계(조인 정의)와 같은 데이터 원본 데이터.</p></li><li><p>쿼리에서 반환되는 데이터 값.데이터를 이해하는 데 도움을 주기 위해 필드 값의 일부 샘플이 LLM으로 전송됩니다.그런 다음 생성된 SQL이 전체 데이터 원본에 대해 실행됩니다.</p></li></ul></td><td><p>Tableau Cloud: Azure OpenAI</p><p>Tableau Server: OpenAI, Azure OpenAI, 사용자 지정 게이트웨이(모델 무관)</p></td></tr><tr><td>Tableau Cloud, Tableau Server, Tableau Prep Builder</td><td>Tableau Agent - Tableau Prep의 흐름 지원</td><td>Tableau Agent 텍스트 상자에 고객이 입력하는 질문.<p>고객이 Tableau Agent를 통해 제출하는 피드백입니다.</p><p>Tableau Agent에서 사용되는 데이터 원본 및 흐름 단계에 대한 메타데이터 설명입니다(예: 데이터 원본의 필드 및 흐름의 필드 배치).</p><p>필드명(설명 제외) 및 필드 데이터 유형</p><p>Tableau Agent에서 사용되는 데이터 원본의 데이터 샘플링.데이터 원본에서 제외되는 데이터가 없습니다.</p></td><td><p>Tableau Cloud: Azure OpenAI</p><p>Tableau Server: OpenAI, Azure OpenAI, 사용자 지정 게이트웨이(모델 무관)</p></td></tr><tr><td>Tableau Cloud, Tableau Server, Tableau Prep Builder</td><td>Tableau Prep에서 Tableau Agent 지원의 계산 생성</td><td>Tableau Agent 텍스트 상자에 고객이 입력하는 질문.<p>계산된 필드(예: 필드명 및 데이터 유형)를 포함하는 Tableau Prep 흐름 단계의 메타데이터입니다.</p></td><td><p>Tableau Cloud: Azure OpenAI</p><p>Tableau Server: OpenAI, Azure OpenAI, 사용자 지정 게이트웨이(모델 무관)</p></td></tr><tr><td>Tableau Cloud</td><td>Tableau Catalog - 데이터 원본, 통합 문서 및 테이블에 대한 초안 설명</td><td>데이터 자산(데이터 원본, 통합 문서, 테이블)에 대한 메타데이터 설명입니다.</td><td>Azure OpenAI</td></tr></tbody></table>