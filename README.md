🧾 5. Documentation du processus de débogage

Tu peux rédiger ton rapport comme ceci 👇

Rapport de débogage React

1. Configuration initiale
	•	Application : debug-app
	•	Outils utilisés : React Developer Tools (Chrome)
	•	Composants : App, Child

2. Problèmes identifiés
	•	Le composant Child ne recevait pas la prop number.
	•	L’état count était de type chaîne ("0") au lieu de nombre.

3. Actions de débogage
	•	Inspection des props via React DevTools → constat de undefined.
	•	Correction dans App.js : ajout de number={count}.
	•	Correction du type dans useState(0).

4. Résultat final
	•	Les props et états sont maintenant correctement transmis et mis à jour.
	•	Le compteur fonctionne parfaitement.

5. Vérification
	•	Aucun avertissement dans la console.
	•	L’application réagit comme prévu à chaque clic.