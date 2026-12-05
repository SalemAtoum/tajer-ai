# Tajer AI — Project Overview

## Identity

- **Project:** Tajer AI
- **Tagline:** The Smart Manager for Every Small Business Owner in Jordan
- **Context in supplied report:** National Technology Festival 2026, Business and Society Technology track
- **Product concept:** A bilingual web assistant for small and micro business owners in Jordan
- **Primary users:** Cafes, restaurants, salons, retail shops, and other small local businesses

## Problem the concept addresses

Small business owners may need to handle social-media marketing, sales monitoring, pricing, customer replies, and competitor awareness without dedicated staff or specialist tools. Tajer AI proposes bringing several of these tasks into one Arabic-first and English-supported interface.

## Main modules

1. **Marketing content:** Prepare social media copy, captions, hashtags, and a short-form video idea.
2. **Sales dashboard:** Present sample sales totals, a weekly chart, peak-hour labels, and customer-insight cards.
3. **Smart recommendations:** Show business recommendations and their explanatory rationale.
4. **Competitor analysis:** Present illustrative market-gap and competitor-pricing insights for a selected business type and area.
5. **Auto-reply bot:** Configure sample FAQ entries and toggle a visual bot status.
6. **Smart pricing:** Estimate a selling price from cost, current price, and a selected demand category using fixed rules.
7. **Business health check:** Convert five user ratings into a simple percentage score and explanatory category.

## Languages and interaction

The frontend has Arabic RTL and English LTR modes. The pages share a common visual language and a shared stylesheet. Browser-side JavaScript controls navigation, language switching, simple calculations, sample output, and limited local storage.

## Intended future architecture described in the submitted report

The report describes a three-layer solution:

- Browser frontend built with HTML, CSS, and JavaScript.
- Python FastAPI backend exposing a health check and four AI endpoints.
- OpenRouter API / LLM layer to generate marketing, recommendations, competitor analysis, and customer replies.

The submitted ZIP does not include the FastAPI source or its requirements/configuration files. This architecture is therefore documented as the intended/reported design, not as a backend included in this repository.
