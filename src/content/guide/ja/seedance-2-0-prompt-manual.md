---
title: "即夢 Seedance 2.0 最強マニュアル・Seedance 2.0 プロンプト"
description: "Seedance 2.0 のプロンプトの書き方。即夢 Seedance 2.0 マニュアル：マルチモーダル参照、@ 構文、カメラ・モーション再現、動画延長と編集。Seedance 2.0 プロンプトのベストプラクティスを解説。"
pubDate: "2026-03-15"
heroImage: "https://img.seedance22.com/aiweb/seedance-1.mp4"
---

Seedance 2.0 は、画像・動画・音声・テキストを入力できる AI 動画生成モデルです。本ガイドでは **Seedance 2.0 のプロンプトの書き方** とポイントをまとめます。

## 一、Seedance 2.0 のパラメータと機能

| 項目 | 内容 |
|------|------|
| 画像入力 | 最大 9 枚 |
| 動画入力 | 最大 3 本、合計 15 秒以内 |
| 音声入力 | MP3、最大 3 本、合計 15 秒以内 |
| テキスト入力 | 自然言語プロンプト |
| 生成時間 | 4～15 秒で選択可 |
| 音声出力 | 効果音・BGM 対応 |

複数入力時は合計 12 ファイルまで。画面やリズムに影響の大きい素材を優先してアップロードしてください。

<video src="https://img.seedance22.com/aiweb/seedance-1.mp4" controls width="100%"></video>

## 二、基本性能：より安定・スムーズ・リアルに

Seedance 2.0 は物理法則、動きの滑らかさ、指示の理解、スタイルの一貫性が向上しており、複雑な動きや連続動作にも対応します。

**プロンプト例：**  
少女が洗濯物を優雅に干し、干し終わったらバケツからもう一枚取り出して力強く振る。

<video src="https://img.seedance22.com/aiweb/seedance-2.mp4" controls width="100%"></video>

## 三、マルチモーダルと Seedance 2.0 プロンプトの書き方

### 1. マルチモーダル参照

テキスト・画像・動画・音声を「使用対象」または「参照対象」としてアップロードできます。**Seedance 2.0 のプロンプト** で動き・効果・カメラワーク・人物・シーン・音声を明確に書けば、モデルが正しく解釈します。

- 参照画像：構図とキャラクターの細部を再現  
- 参照動画：カメラ言語、動きのリズム、クリエイティブな効果を再現  
- 動画のスムーズな延長・つなぎ、「続きを撮る」に対応  
- 編集：キャラ差し替え、カット、追加

素材が多いときは、プロンプトで **@图1、@视频1** のように対応関係を明示してください。

### 2. よく使う書き方の例

- **初帧/終帧 + 参照動画の動き**  
  「@图1 を初帧に、@视频1 の格闘の動きを参照」

- **既存動画の延長**  
  「@视频1 を 5 秒延長」（生成時間は「追加部分」の長さ、例：5 秒を指定）

- **複数動画の融合**  
  「@视频1 と @视频2 の間にシーンを追加、内容は……」

- **連続動作**  
  「キャラがジャンプから回転へ直接移行、動きをなめらかに。@图1 @图2 @图3」

### 3. 一貫性、カメラワーク、クリエイティブ再現

Seedance 2.0 は顔・衣装・シーン・カメラのスタイルを一貫させやすく、難易度の高いカメラワークや複雑な動きの参照再現にも対応しています。クリエイティブな転場、広告仕上げ、映画のワンカットなどは、参照図や参照動画を用意し、プロンプトで「@视频1 のリズムとカメラを参照、@图1 のキャラ」と書けば再現できます。

## 四、まとめ

**Seedance 2.0 のプロンプト** のコツは、「何を参照して何をするか」をはっきり書き、@ で素材を紐付けることです。マルチモーダルと明確な指示で、創作をよりコントロールしやすく、効率的にできます。

<div style="text-align:center; margin: 2rem 0;">
  <a href="https://app.seedance22.com/ja/generate/video-tools/seedance/?model=seedance-2.5&utm_source=seedance22&utm_medium=seo&utm_campaign=ja_guide_detail&utm_content=article_body" target="_blank" rel="noopener noreferrer" style="display:inline-block; padding: 1rem 2rem; background: linear-gradient(135deg, #eab308 0%, #f59e0b 100%); color: #000; font-weight: 800; font-size: 1.125rem; border-radius: 9999px; text-decoration: none; box-shadow: 0 4px 14px rgba(234,179,8,0.4);">Seedance を始める</a>
</div>
