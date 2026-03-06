# COURS : L'Expérience E-commerce Premium (DiamondPastry)

Ce cinquième projet illustre comment on crée une boutique en ligne qui ne se contente pas de vendre, mais qui raconte une histoire de luxe et de gourmandise via le protocole BMAD.

## 1. Le "Luxury mix" Typographique
Observez la configuration dans `layout.tsx` et `globals.css` :
```css
  --font-serif: "Playfair Display", serif;
  --font-sans: var(--font-geist-sans), Arial, sans-serif;
```
Le choix d'utiliser une police **Serif** (avec empattements) pour les titres (`h1`, `h2`) couplée à une police **Sans-Serif** moderne pour le corps de texte est la marque de fabrique du web design "Premium / Fashion".
- La Serif apporte l'héritage, le classicisme et l'élégance artisanale.
- La Sans-Serif assure une lisibilité parfaite sur mobile et une touche de modernité technique.

## 2. État du Panier Persistent (Zustand + Persist)
Dans `cartStore.ts`, nous utilisons un middleware de persistance :
```tsx
persist(
  (set, get) => ({ ... }),
  { name: 'diamond-pastry-cart' }
)
```
**Pourquoi c'est "God-Tier" ?**
Si l'utilisateur ferme son navigateur ou rafraîchit la page alors qu'il a sélectionné des macarons précieux, ses articles ne disparaissent pas. Le store se synchronise automatiquement avec le `localStorage`. C'est l'essence même d'une expérience utilisateur fluide : ne jamais faire perdre de temps au client.

## 3. Micro-interactions : Le "Hover Lift"
Dans `globals.css`, nous avons défini une classe utilitaire :
```css
.hover-lift {
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.hover-lift:hover {
  transform: translateY(-8px);
}
```
Au survol d'un gâteau dans le catalogue, la carte semble se "soulever". L'utilisation d'une courbe de Bézier personnalisée (`cubic-bezier`) donne un effet de ressort (spring) organique plutôt qu'une transition linéaire mécanique. C'est ce petit détail qui rend l'interface "vivante" et tactile.

## 4. Architecture : Le Panier latéral (Cart Drawer)
Le `CartDrawer.tsx` utilise `AnimatePresence` de Framer Motion. 
Le panier ne s'affiche pas brusquement ; il "glisse" depuis la droite. Ce mouvement latéral est intuitif car dans la psychologie utilisateur, le panier est souvent perçu comme un espace "à part" de la navigation principale. En le traitant comme un tiroir (Drawer), on garde l'utilisateur sur la page de vente tout en lui permettant de gérer ses achats.

---
> *En pâtisserie comme en code, l'excellence réside dans les détails que personne ne voit mais que tout le monde ressent.* - **L'Agent BMAD**
