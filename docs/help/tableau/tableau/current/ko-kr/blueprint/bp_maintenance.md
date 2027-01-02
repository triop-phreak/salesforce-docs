---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e86fada86b0bee6da36a48e3af54831b93a83b4ad421b970ed43e0c9e015665b
title: Tableau 유지 관리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/blueprint/bp_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/ko-kr/bp_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dcb40be5c22e00345a88a9489a7403386b8a3bdb800cf35361b917a298469341
description: Blueprint overview of regular maintenance activities that keep a Tableau deployment running smoothly.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 유지 관리

> [!TIP]
> 
> 이 콘텐츠는 조직이 데이터를 사용하여 영향력을 높이는 방법을 분석 및 개선하는 데 도움을 주는 성숙도 프레임워크인 Tableau Blueprint의 일부입니다. 여정을 시작하려면 [평가](https://www.tableau.com/ko-kr/learn/webinars/tableaus-blueprint-self-assessment)를 수행하십시오.

조직 전체에서 분석 사용이 증가함에 따라, Tableau는 데이터 기반의 비즈니스 의사 결정에서 업무상 중요한 요소가 됩니다. 정기적인 유지 관리 활동을 통해 Tableau 배포가 최상의 상태로 실행되도록 유지할 수 있습니다. 데이터 모니터링은 많은 유지 관리 의사 결정의 원동력이 될 것입니다.

Tableau Server를 위한 성능 조정, 로드 테스트 및 용량 계획을 포함하여, 증가하는 분석 사용을 지원하도록 변화 관리 프로세스를 체계화할 수 있습니다. Tableau Server와 Tableau Cloud 모두, 업그레이드 계획과 실행은 새로운 Tableau 버전으로 이동하기 위한 커뮤니케이션, 교육 및 지원 계획과 함께 되어야 합니다.

## Tableau Server

Tableau Server 관리자는 서버 상태를 확인하고, 서버 활동을 분석 및 모니터링하며, 예약된 작업을 관리하고, 기타 유지 관리 활동을 수행하게 됩니다. Tableau Server 유지 관리 활동은 아래 테이블에 나와 있습니다.

<table class="table--plain"><thead><tr><th><p>작업</p></th><th><p>설명</p></th><th><p>도구</p></th><th><p>빈도</p></th></tr></thead><tbody><tr><td><p>Active Directory 동기화</p></td><td><p>Active Directory 그룹 동기화</p></td><td><p>Tableau Server 설정</p></td><td><p>매일</p></td></tr><tr><td><p>프로덕션 환경 백업</p></td><td><p>지난 7일 동안 보존된, Tableau Server 클러스터의 외부에 위치한 콘텐츠 및 설정 복사본 생성</p></td><td><p>TSM CLI</p></td><td><p>매일</p></td></tr><tr><td><p>프로덕션 환경을 테스트 환경으로 복원</p></td><td><p>프로덕션 환경의 현재 상태를 테스트 환경으로 복원</p></td><td><p>TSM CLI</p></td><td><p>로드 테스트, 업그레이드 테스트 또는 베타 프로그램 참여 전</p></td></tr><tr><td><p>데이터베이스 유지 관리/</p><p>로그 파일 정리</p></td><td><p>Tableau Server PostgreSQL 데이터베이스의 http_requests 테이블에서 Tableau Server 로그 파일, 임시 파일 및 행을 제거하고 아카이브</p></td><td><p>TSM CLI</p></td><td><p>매월</p><p>&nbsp;</p></td></tr><tr><td><p>로드 테스트/<br>용량 계획</p></td><td><p>환경, 데이터, 워크로드 및 사용 현황 프로필과 관련한 Tableau Server의 용량 이해</p></td><td><p>TabJolt(Windows만 해당)</p></td><td><p>매분기</p></td></tr><tr><td><p>리소스 관리</p></td><td><p>180일 동안 액세스하지 않은 오래된 콘텐츠 아카이브</p></td><td><p>관리자 뷰</p></td><td><p>업그레이드하기 전, 1년에 2~4회</p></td></tr><tr><td><p>업그레이드</p></td><td><p>새 릴리스를 평가하고 업그레이드를 계획/실행하는 프로세스</p></td><td><p>TSM CLI</p></td><td><p>후원자와 프로젝트 팀 간에 합의된 주기</p></td></tr></tbody></table>

## Tableau Cloud

Tableau Cloud의 이점 중 하나는 Tableau Cloud가 SaaS 분석 플랫폼이므로 Tableau에서 유지 관리한다는 점입니다. 결과적으로, 다음과 같은 최소 유지 관리 활동이 필요합니다.

<table class="table--plain"><colgroup><col style="width: 135px;"><col style="width: 460px;"><col style="width: 83px;"><col></colgroup><thead><tr><th><p>작업</p></th><th><p>설명</p></th><th><p>도구</p></th><th><p>빈도</p></th></tr></thead><tbody><tr><td><p>오래된 콘텐츠 관리</p></td><td><p>180일 동안 액세스하지 않은 오래된 콘텐츠 아카이브</p></td><td><p>관리자 뷰</p></td><td><p>1년에 2~4회</p></td></tr><tr><td><p>클라이언트 업그레이드</p></td><td><p>새 릴리스를 평가하고 클라이언트 업그레이드를 계획/실행하는 프로세스</p></td><td><p>클라이언트 테스트</p></td><td><p>릴리스 일정에 따름</p></td></tr></tbody></table>

## 이 섹션의 다른 문서