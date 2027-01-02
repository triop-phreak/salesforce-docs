---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb3b9b6f2f3af233d7fe694c8879cb977ace3652f6d227d9cba23dfa0164210b
title: 라우팅 규칙 관리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/routing_rules.md
canonical_url: https://help.tableau.com/current/online/ko-kr/routing_rules.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9710fbfe1ebedf4ee28ffc0d87bb8a3c4d3c81516f9834589e5f32da2dfcf507
description: "Quick start: refresh extracts on a schedule on Tableau Server."
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 라우팅 규칙 관리

라우팅 규칙은 특정 도메인에 대한 트래픽을 처리할 Tableau Bridge 풀을 결정하며, 선택적으로 해당 도메인이 속한 Tableau 프로젝트를 지정할 수도 있습니다.

**참고:** 라우팅 규칙은 사설망 허용 목록을 대체하며, 도메인 및 프로젝트 기반 라우팅을 제공합니다.기존 허용 목록 항목은 동일한 풀에 할당된 **허용** 라우팅 규칙으로 전환되므로 다시 만들 필요가 없습니다.

## 필수 요건

- 허용 규칙을 만들기 전에 기본 풀이 아닌 풀을 하나 이상 만듭니다.
- 대상 도메인을 확인합니다(예: myco.com, \*.myco.com, 172.16.0.0).

**참고:** \*.tableau.com과 같은 Tableau가 소유한 도메인은 지원되지 않습니다.

## 규칙 조건

각 라우팅 규칙은 구성 가능한 세 가지 매개 변수로 구성됩니다.

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 197px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 238px;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">조건</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">설명</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">필수</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">규칙 유형</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>허용</b>은 일치하는 트래픽을 특정 풀로 라우팅합니다.<b>차단</b>은 규칙과 일치하는 트래픽을 Bridge가 라우팅하지 못하도록 합니다.차단 규칙에는 풀이 할당되지 않습니다.규칙은 고유해야 합니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">예</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">도메인</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">규칙이 적용되는 도메인 이름 또는 IP 주소입니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">예</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>프로젝트</p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">규칙 범위를 지정할 하나 이상의 Tableau 프로젝트(중첩된 하위 프로젝트 포함)입니다.비워 두면 규칙이 모든 프로젝트의 도메인에 적용됩니다.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>선택 사항</p></td></tr></tbody></table>

**참고**: 각 규칙 조합은 고유해야 합니다.프로젝트 수준 조건은 Tableau Desktop 또는 Tableau Prep에서 게시된 리소스에만 적용됩니다.웹에서 작성된 콘텐츠는 도메인을 기준으로만 평가됩니다.

## 풀 및 라우팅 규칙

Bridge 풀은 할당된 Bridge 클라이언트 간에 라이브 쿼리와 추출 새로 고침을 분산합니다.라우팅 규칙은 특정 쿼리가 어느 풀로 이동할지 결정합니다. 쿼리가 규칙의 도메인(지정된 경우 프로젝트 포함)과 일치하면 Bridge는 기본 풀로 대체하는 대신 해당 규칙의 풀로 라우팅합니다.

**참고**: 라우팅 규칙을 설정하기 전에 대상 풀을 만드십시오.**허용** 규칙에는 트래픽을 수신할 기본 풀이 아닌 풀이 하나 이상 필요합니다.

## 라우팅 규칙 만들기

1. 사이트의 **설정** 페이지에서 **라우팅 규칙** 섹션으로 이동합니다.
2. **\+ 라우팅 규칙 추가**를 클릭합니다.
3. **규칙 유형**에서 **허용** 또는 **차단**을 선택합니다.
4. **규칙 세부 정보**의 도메인에 규칙과 일치하는 도메인을 입력합니다.
5. (선택 사항) **프로젝트**에서 규칙의 범위를 지정할 하나 이상의 프로젝트를 선택합니다.검색 상자를 사용하거나 프로젝트를 확장하고 특정 하위 프로젝트 또는 폴더를 선택합니다.
    
    프로젝트와 관계없이 도메인에 규칙을 적용하려면 **프로젝트**를 비워 둡니다.
6. **허용**을 선택한 경우 일치하는 트래픽을 처리할 **풀**을 선택합니다.
7. **저장**을 클릭합니다.

새 규칙이 기존 규칙과 중복되면 저장되지 않습니다.규칙이 고유해질 때까지 규칙에 경고 아이콘이 표시됩니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/routing_rule_441x449.png)

**참고:** 프로젝트 기반 조건은 현재 Tableau Desktop 또는 Prep에서 게시된 Bridge 연결 리소스에만 적용됩니다.웹 작성으로 게시된 콘텐츠는 규칙을 평가할 때 웹 작성 리소스의 프로젝트 정보를 사용할 수 없으므로 도메인으로만 필터링할 수 있습니다.

## 라우팅 규칙 편집

1.**라우팅 규칙** 테이블에서 변경하려는 규칙을 찾습니다.

2.**동작** 열에서 편집 아이콘을 클릭합니다.

3.규칙 유형, 도메인, 프로젝트 선택 또는 풀을 업데이트한 다음 **저장**을 클릭합니다.

편집된 규칙이 기존 규칙과 중복되면 저장할 수 없습니다.규칙을 고유하게 만들 때까지 경고 아이콘이 계속 표시됩니다.

## 라우팅 규칙 삭제

**동작** 열에서 규칙 옆에 있는 삭제 아이콘을 클릭합니다.삭제된 규칙은 복원할 수 없습니다.트래픽은 자동으로 다음 일치 규칙을 따르거나 기본 풀로 라우팅됩니다.

**참고:** 차단 규칙은 사이트 전체에 적용됩니다.일부 프로젝트에만 도메인을 차단할 수는 없습니다.

## 라우팅 규칙 보기 및 구성

라우팅 규칙 테이블 위의 **보기 기준** 드롭다운을 사용하여 규칙을 다양한 방식으로 그룹화할 수 있습니다.규칙 그룹화 기준:

- **라우팅 규칙:** 규칙당 하나의 행을 표시하며, 기본 보기 방식입니다.
- **도메인:** 규칙을 도메인별로 그룹화하고, 각 도메인에 포함된 규칙의 개수를 보여주며, 해당 도메인에 또 다른 규칙을 추가할 수 있는 바로 가기를 표시합니다.
- **풀:** 라우팅되는 풀을 기준으로 규칙을 그룹화합니다.
- **규칙 유형:** 규칙을 **허용** 또는 **차단**별로 그룹화합니다.

규칙에 둘 이상의 프로젝트가 포함된 경우 규칙 옆에 있는 ⓘ 아이콘을 클릭하여 규칙이 적용되는 프로젝트(및 하위 프로젝트)의 전체 목록을 확인할 수 있습니다.**상태** 열에 표시된 경고 아이콘은 해당 규칙에 주의가 필요함을 나타냅니다.예를 들어 규칙에서 참조하는 프로젝트가 사이트에서 삭제된 경우 경고 아이콘이 표시됩니다.규칙을 편집한 다음 영향을 받는 프로젝트를 업데이트하거나 제거하십시오.

## 사설망 허용 목록에서 마이그레이션

라우팅 규칙은 사설망 도메인 허용 목록을 대체합니다. 허용 목록을 사용하여 도메인을 풀에 매핑한 경우 기존 항목은 자동으로 동일한 풀을 가리키는 **허용** 라우팅 규칙으로 전환됩니다.항목을 다시 만들 필요가 없습니다.

**기본 풀**은 이전 버전과의 호환성을 위해 마이그레이션 후에도 계속 사용할 수 있지만, 더 이상 권장되는 라우팅 관리 방법은 아닙니다.더 세밀하게 제어하려면 전용 풀을 만들고 라우팅 규칙을 사용하여 도메인 및 프로젝트(선택 사항)에 매핑하십시오.

## 프로젝트 기반 라우팅이 결정되는 방식

라우팅 규칙에 프로젝트 조건이 포함된 경우 Bridge는 쿼리된 데이터 원본 또는 가상 연결이 포함된 프로젝트를 평가합니다.Bridge는 해당 연결을 사용하는 통합 문서나 흐름이 포함된 프로젝트는 평가하지 않습니다.대부분의 경우 두 프로젝트는 동일합니다.데이터 원본은 특정 프로젝트에 속해 있는데, 다른 프로젝트에 있는 통합 문서가 해당 데이터 원본을 사용하는 경우처럼 두 프로젝트가 서로 다를 수도 있습니다.

<table style="border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" class="simple-table"><colgroup><col style="width: 498px;"><col></colgroup><tbody><tr><td style="font-weight: bold;">콘텐츠 유형</td><td style="font-weight: bold;">라우팅에 사용되는 프로젝트</td></tr><tr><td>PDS(게시된 데이터 원본) 또는 VConn(가상 연결) 추출 새로 고침</td><td>PDS 또는 VConn 프로젝트</td></tr><tr><td>PDS에 대한 라이브 연결이 있는 통합 문서</td><td>PDS 프로젝트</td></tr><tr><td>VConn의 통합 문서(라이브)</td><td>VConn 프로젝트</td></tr><tr><td>통합 문서 → 직접 DB/파일(EDS)</td><td>통합 문서 프로젝트</td></tr><tr><td>PDS의 흐름(라이브)</td><td>PDS 프로젝트</td></tr><tr><td>VConn의 흐름(라이브)</td><td>VConn 프로젝트</td></tr><tr><td>흐름 → 직접 DB/파일</td><td>흐름 프로젝트</td></tr><tr><td>VConn에 대한 라이브 연결이 있는 PDS</td><td>VConn 프로젝트</td></tr><tr><td>통합 가능한 데이터 원본(MVP에 포함되지 않음) - PDS1에 라이브 연결된 PDS2</td><td>PDS1 프로젝트</td></tr><tr><td>통합 가능한 DS의 통합 문서(PDS1에 라이브 연결된 PDS2)</td><td>PDS1 프로젝트</td></tr><tr><td>통합 가능한 DS의 흐름</td><td>지원 안 함</td></tr></tbody></table>

## 공유 데이터 원본에 미치는 영향

공유 또는 중앙 프로젝트(예: 'BITeam')의 데이터 원본이 다른 부서 프로젝트(예: 'Finance')의 통합 문서에서 사용되는 경우, 해당 데이터 원본에 대한 쿼리는 공유 데이터 원본의 프로젝트를 기준으로 라우팅됩니다.부서별 쿼리를 서로 다른 풀로 라우팅하려면 프로젝트 간에 하나의 데이터 원본을 공유하는 대신 각 부서 프로젝트에 데이터 원본 복사본을 게시하면 됩니다.

## 제한 사항

- 라우팅 규칙은 통합 가능한 데이터 원본을 지원하지 않습니다.통합 가능한 데이터 원본을 기반으로 작성된 통합 문서의 라우팅 동작은 정의되어 있지 않습니다.
- 웹에서 작성된 콘텐츠의 경우, 라우팅 규칙은 도메인을 기준으로만 일치 여부를 판단합니다.프로젝트 기반 조건은 사용할 수 없습니다.[참고](#Note:)를 참조하십시오.
- 현재 여러 라우팅 규칙을 한 번에 일괄 편집하는 기능은 지원되지 않습니다.예를 들어 여러 규칙의 도메인 또는 풀을 동시에 변경할 수 없습니다.