# Out of House (demo, made-up venues)
An agentic website built from the Cognizant agentic-web starter (Apache-2.0; see runtime/LICENSE.txt).

## Run on your computer (needs Node.js 22+)
1. Unzip, then open a terminal in this folder.
2. `node serve_site.mjs . --port 8080`
3. Open http://localhost:8080
4. Open "AI model settings", choose your provider and paste your key there only. Set a spending limit.

The template's default model is for Otari. With an OpenAI key, pick OpenAI and an OpenAI model in settings.

## Try
"We need wheelchair access and captions. Budget $120." Then: "Save the first plan."

Test without a key: `node test.mjs`
