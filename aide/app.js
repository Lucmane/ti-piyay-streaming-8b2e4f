/* ==========================================================================
   ONDE — Centre d'Aide Interactif
   Données réelles en français + logique d'interaction complète
   ========================================================================== */

(function () {
  "use strict";

  const ARTICLES = [
    {
      id: "led-orange",
      category: "Appareils & Appairage",
      domain: "hardware",
      title: "Comprendre les voyants de l'Onde M1",
      readTime: "2 min",
      updated: "Décembre 2026",
      excerpt: "Signification des signaux lumineux blanc, orange clignotant et rouge fixe.",
      steps: [
        "Blanc doux fixe : enceinte prête, connectée en Wi-Fi ou USB-C Lossless.",
        "Orange clignotant : batterie inférieure à 10 % ou mode appairage Bluetooth en attente.",
        "Rouge fixe : protection thermique ou erreur de démarrage. Débranchez le câble 15 secondes puis relancez."
      ],
      note: "Si l'anneau reste orange alors que l'enceinte est branchée sur secteur, vérifiez que l'adaptateur délivre au moins 30 W USB-C PD."
    },
    {
      id: "appairage-multipoint",
      category: "Appareils & Appairage",
      domain: "hardware",
      title: "Appairer deux appareils en Bluetooth multipoint",
      readTime: "2 min",
      updated: "Décembre 2026",
      excerpt: "Basculer instantanément entre ordinateur et téléphone sans déconnecter l'enceinte.",
      steps: [
        "Maintenez la touche tactile Signal (rouge) pendant 4 secondes jusqu'au battement blanc rapide.",
        "Sélectionnez « Onde M1 Studio » dans les réglages Bluetooth du second appareil.",
        "Mettez en pause la source active avant de lancer la lecture sur la seconde : le basculement est automatique."
      ],
      note: "Jusqu'à 8 appareils restent mémorisés. Maintenez la touche Signal 10 secondes pour effacer la liste complète."
    },
    {
      id: "entree-usbc",
      category: "Appareils & Appairage",
      domain: "hardware",
      title: "Activer l'audio haute résolution par câble USB-C",
      readTime: "3 min",
      updated: "Novembre 2026",
      excerpt: "Configurer le DAC interne 24 bits / 96 kHz sur macOS, Windows et iPadOS.",
      steps: [
        "Branchez un câble USB-C compatible transfert de données (le câble tressé fourni dans la boîte).",
        "Effectuez une double pression rapide sur la molette supérieure pour passer en mode filaire.",
        "Dans les paramètres audio de votre ordinateur, choisissez « Onde M1 DAC (24-bit) » comme sortie principale."
      ],
      note: "Un câble prévu uniquement pour la charge ne transmet aucun signal audio numérique."
    },
    {
      id: "molette-gestes",
      category: "Appareils & Appairage",
      domain: "hardware",
      title: "Raccourcis de la molette aluminium et calibrage",
      readTime: "1 min",
      updated: "Décembre 2026",
      excerpt: "Contrôler le volume fin, le changement de source et la mise en sourdine.",
      steps: [
        "Rotation lente : ajustement par paliers de 1 dB pour une écoute nocturne précise.",
        "Pression simple : lecture / pause immédiate.",
        "Double pression : bascule instantanée entre Wi-Fi Studio, Bluetooth et entrée USB-C."
      ],
      note: "Vous pouvez verrouiller le volume maximal à 75 % depuis l'application web Onde (Préférences > Limiteur acoustique)."
    },
    {
      id: "modifier-adresse",
      category: "Commandes & Livraison",
      domain: "web",
      title: "Modifier l'adresse ou le point relais après paiement",
      readTime: "2 min",
      updated: "Décembre 2026",
      excerpt: "Délai d'intervention avant remise au transporteur et mise à jour directe.",
      steps: [
        "Ouvrez votre espace « Mes commandes » ou utilisez le module « Suivre un colis » en haut de cette page.",
        "Tant que le statut indique « En préparation », cliquez sur « Modifier l'adresse » pour valider le nouveau lieu.",
        "Si le colis est déjà en transit, utilisez le lien transporteur reçu par e-mail pour reprogrammer vers un point relais."
      ],
      note: "Pour des raisons de sécurité sur les paiements 3D Secure, un changement de pays nécessite l'annulation et une nouvelle commande."
    },
    {
      id: "suivi-colis-bloque",
      category: "Commandes & Livraison",
      domain: "web",
      title: "Mon suivi transporteur n'évolue plus depuis 48 heures",
      readTime: "2 min",
      updated: "Décembre 2026",
      excerpt: "Vérifications douanières, scan entrepôt et déclenchement d'une enquête express.",
      steps: [
        "Un écart de 24 à 48 h apparaît fréquemment entre l'étiquetage atelier et le premier scan au hub national.",
        "Vérifiez les éventuels e-mails de douane (Suisse, Royaume-Uni, Canada) demandant validation sans frais supplémentaires.",
        "Au-delà de 72 h ouvrées sans mouvement, ouvrez un ticket avec votre numéro OND : nous réexpédions un colis neuf sous 24 h."
      ],
      note: "Toutes les expéditions Onde sont assurées à 100 % contre la perte et les dommages pendant le transport."
    },
    {
      id: "retour-30-jours",
      category: "Commandes & Livraison",
      domain: "web",
      title: "Retourner un appareil sous 30 jours (essai gratuit)",
      readTime: "2 min",
      updated: "Novembre 2026",
      excerpt: "Édition du bordereau prépayé et délais de remboursement sur carte ou virement.",
      steps: [
        "Testez votre appareil chez vous pendant 30 jours calendaires à compter de la date de livraison.",
        "Générez votre étiquette de retour prépayée depuis le suivi de commande en choisissant le motif.",
        "Le remboursement intégral est déclenché dès le scan du colis par le transporteur (sous 3 à 5 jours ouvrés sur votre compte)."
      ],
      note: "Conservez la mousse de calage moulée pour protéger la grille acoustique lors du trajet retour."
    },
    {
      id: "facture-tva",
      category: "Abonnement & Facturation",
      domain: "web",
      title: "Télécharger une facture PDF avec numéro de TVA",
      readTime: "1 min",
      updated: "Décembre 2026",
      excerpt: "Ajouter votre raison sociale et votre SIRET ou TVA intracommunautaire rétroactivement.",
      steps: [
        "Rendez-vous dans Compte > Facturation puis cliquez sur « Coordonnées de facturation ».",
        "Renseignez votre raison sociale et votre numéro de TVA (ex. FR00123456789).",
        "Toutes les factures passées et futures se régénèrent automatiquement au format PDF conforme."
      ],
      note: "Pour les achats en entreprise hors TVA française, l'autoliquidation s'applique dès validation du numéro VIES."
    },
    {
      id: "changer-forfait",
      category: "Abonnement & Facturation",
      domain: "web",
      title: "Passer d'un forfait Solo à Studio Famille ou Équipe",
      readTime: "2 min",
      updated: "Décembre 2026",
      excerpt: "Calcul automatique au prorata et conservation de vos bibliothèques.",
      steps: [
        "Depuis votre compte web Onde, ouvrez « Abonnement actif » et sélectionnez « Changer de formule ».",
        "Le montant déjà réglé sur le mois en cours est automatiquement déduit au prorata.",
        "Invitez jusqu'à 5 membres par lien sécurisé ; chaque profil garde son propre historique d'écoute."
      ],
      note: "La résiliation reste possible à tout moment en un clic sans préavis ni frais cachés."
    },
    {
      id: "moyen-paiement",
      category: "Abonnement & Facturation",
      domain: "web",
      title: "Paiement refusé ou carte expirée : mettre à jour",
      readTime: "1 min",
      updated: "Décembre 2026",
      excerpt: "Relancer un prélèvement sans perdre l'accès au streaming haute résolution.",
      steps: [
        "Ouvrez Paramètres > Cartes enregistrées et ajoutez votre nouveau moyen de paiement (Visa, Mastercard, Apple Pay, SEPA).",
        "Définissez la nouvelle carte par défaut et cliquez sur « Régulariser l'échéance en attente ».",
        "Votre accès Studio Lossless reste actif pendant 7 jours de grâce en cas d'incident bancaire."
      ],
      note: "Certaines cartes virtuelles à usage unique bloquent les prélèvements récurrents mensuels."
    },
    {
      id: "double-auth",
      category: "Compte & Sécurité",
      domain: "web",
      title: "Activer la double authentification (Passkey ou TOTP)",
      readTime: "2 min",
      updated: "Décembre 2026",
      excerpt: "Protéger votre compte avec Face ID, clé matérielle ou application d'authentification.",
      steps: [
        "Accédez à Sécurité du compte puis sélectionnez « Clés d'accès (Passkeys) et 2FA ».",
        "Enregistrez une Passkey biométrique ou scannez le QR code avec votre gestionnaire de mots de passe.",
        "Téléchargez vos 8 codes de secours à conserver hors ligne."
      ],
      note: "Nous ne demandons jamais votre code de vérification par téléphone ou messagerie sociale."
    },
    {
      id: "sessions-actives",
      category: "Compte & Sécurité",
      domain: "web",
      title: "Déconnecter un appareil perdu ou inconnu à distance",
      readTime: "1 min",
      updated: "Novembre 2026",
      excerpt: "Révoquer instantanément les jetons d'accès web, mobiles et matériels.",
      steps: [
        "Ouvrez Compte > Appareils connectés pour voir la liste avec ville, navigateur et dernière activité.",
        "Cliquez sur « Révoquer l'accès » en face de l'appareil concerné.",
        "Par précaution, mettez ensuite à jour votre mot de passe principal."
      ],
      note: "La révocation prend effet en moins de 5 secondes sur toutes les applications Onde ouvertes."
    },
    {
      id: "export-rgpd",
      category: "Compte & Sécurité",
      domain: "web",
      title: "Exporter mes playlists, favoris et données personnelles",
      readTime: "2 min",
      updated: "Décembre 2026",
      excerpt: "Archive portable au format JSON et CSV générée en quelques minutes.",
      steps: [
        "Allez dans Confidentialité > Portabilité des données.",
        "Choisissez les éléments à inclure (listes d'écoute, courbes EQ, historique de commandes).",
        "Vous recevez un lien de téléchargement chiffré valable 72 heures."
      ],
      note: "Les courbes d'égalisation exportées peuvent être réimportées directement dans le lecteur web Onde."
    },
    {
      id: "garantie-3-ans",
      category: "Garantie & Atelier",
      domain: "hardware",
      title: "Fonctionnement de la garantie modulaire 3 ans",
      readTime: "2 min",
      updated: "Décembre 2026",
      excerpt: "Couverture pièces et main-d'œuvre sans décote et échange anticipé.",
      steps: [
        "Chaque enceinte et casque Onde acheté sur onde.fm est couvert automatiquement pendant 36 mois.",
        "Pour les pannes matérielles avérées, nous expédions une unité reconditionnée à neuf avant même le retour de la vôtre.",
        "Les modules d'usure (batterie, coussinets, grille) restent remplaçables avec un simple tournevis Torx T6."
      ],
      note: "La garantie reste rattachée au numéro de série de l'appareil, même en cas de revente d'occasion."
    },
    {
      id: "pieces-detachees",
      category: "Garantie & Atelier",
      domain: "hardware",
      title: "Commander une batterie, une grille ou un coussinet neuf",
      readTime: "2 min",
      updated: "Novembre 2026",
      excerpt: "Disponibilité garantie 7 ans et notices de remplacement illustrées.",
      steps: [
        "Relevez le numéro de série gravé sous le patin en silicone de votre appareil.",
        "Sélectionnez la pièce correspondante dans la section Atelier Pièces (livraison sous 48 h).",
        "Suivez le guide pas-à-pas inclus : le remplacement d'une batterie Onde M1 prend 4 minutes sans colle."
      ],
      note: "Les réparations effectuées par vos soins avec nos pièces officielles préservent intégralement la garantie."
    },
    {
      id: "reparer-micro-usb",
      category: "Garantie & Atelier",
      domain: "hardware",
      title: "Nettoyer ou remplacer la carte port USB-C",
      readTime: "3 min",
      updated: "Octobre 2026",
      excerpt: "Résoudre un faux contact mécanique sans immobiliser tout l'appareil.",
      steps: [
        "Éteignez l'appareil et soufflez brièvement à l'air sec pour retirer d'éventuelles poussières dans le connecteur.",
        "Testez avec un second câble USB-C connu pour écarter un défaut de fiche.",
        "Si le jeu mécanique persiste, commandez le module USB-C amovible (couvert sous garantie à 0 €)."
      ],
      note: "Évitez les cure-dents métalliques qui peuvent court-circuiter les broches d'alimentation."
    },
    {
      id: "raccourcis-web",
      category: "Application Web & API",
      domain: "web",
      title: "Raccourcis clavier du lecteur web Onde Studio",
      readTime: "1 min",
      updated: "Décembre 2026",
      excerpt: "Piloter la lecture, le chargement de pistes lossless et les files d'attente au clavier.",
      steps: [
        "Espace : lecture / pause · Flèches Droite/Gauche : saut de 10 secondes.",
        "Touches 1 à 5 : bascule directe entre vos égaliseurs acoustiques sauvegardés.",
        "Touche Q : ouvrir la file d'attente haute résolution · Cmd/Ctrl + K : recherche globale."
      ],
      note: "Les touches multimédias matérielles de votre clavier fonctionnent également lorsque l'onglet est réduit."
    },
    {
      id: "webhooks-dac",
      category: "Application Web & API",
      domain: "web",
      title: "Connecter les webhooks locaux et contrôle MIDI / OSC",
      readTime: "3 min",
      updated: "Décembre 2026",
      excerpt: "Automatiser l'allumage studio, Home Assistant et le retour d'état JSON.",
      steps: [
        "Activez l'API locale dans l'application Onde (Paramètres avancés > Réseau local port 4180).",
        "Interrogez GET /v1/status pour lire le niveau en dB, la source active et l'état de veille.",
        "Configurez un jeton Bearer local pour piloter le changement d'entrée depuis Stream Deck ou Home Assistant."
      ],
      note: "L'API locale reste strictement isolée sur votre réseau domestique et n'expose rien sur Internet."
    }
  ];

  const HOTSPOTS = {
    led: {
      title: "Anneau LED d'état",
      code: "DIAG-LED-01",
      desc: "Blanc fixe : prêt en Lossless. Orange clignotant : mode appairage ou batterie faible. Rouge fixe : maintenez le bouton arrière 10 s pour relancer.",
      articleId: "led-orange"
    },
    pair: {
      title: "Touche Signal (Appairage & Reset)",
      code: "HW-BTN-RED",
      desc: "Pression 4 s : ouvre l'appairage Bluetooth multipoint. Pression 10 s : réinitialisation complète Wi-Fi et mémoire d'appareils.",
      articleId: "appairage-multipoint"
    },
    dial: {
      title: "Molette aluminium crantée",
      code: "HW-ENC-24",
      desc: "Rotation : volume par paliers de 1 dB. Clic simple : lecture/pause. Double clic : bascule instantanée Wi-Fi ↔ USB-C DAC ↔ Bluetooth.",
      articleId: "molette-gestes"
    },
    usbc: {
      title: "Port USB-C Audio & Charge PD",
      code: "IO-USBC-96K",
      desc: "Prend en charge l'audio numérique 24 bits / 96 kHz et la charge rapide 30 W. Utilisez un câble certifié données pour la liaison DAC.",
      articleId: "entree-usbc"
    }
  };

  const ORDERS = {
    "OND-4821": {
      id: "OND-4821",
      item: "Onde M1 Pierre Chaude + Câble USB-C tressé",
      status: "En transit — Arrivée demain avant 18 h",
      isTransit: true,
      step: 3,
      steps: ["Validée", "Préparée", "En transit", "Livrée"],
      carrier: "Chronopost Express · Colis assuré"
    },
    "OND-4790": {
      id: "OND-4790",
      item: "Coussinets acoustiques Atelier (Paire)",
      status: "Livrée le 21 décembre à Paris 11e",
      isTransit: false,
      step: 4,
      steps: ["Validée", "Préparée", "Expédiée", "Livrée"],
      carrier: "Colissimo Suivi · Signé"
    },
    "OND-4855": {
      id: "OND-4855",
      item: "Onde M1 + Abonnement Studio 12 mois",
      status: "En préparation à l'atelier",
      isTransit: true,
      step: 2,
      steps: ["Validée", "Préparation", "Expédition", "Livraison"],
      carrier: "Modification d'adresse encore disponible"
    }
  };

  const TROUBLESHOOT_FLOW = {
    root: {
      step: "Étape 1 / 3",
      prompt: "Quel domaine correspond le mieux à votre blocage ?",
      options: [
        { id: "audio", label: "Son, appairage ou câble USB-C", desc: "Coupures, silence, LED orange/rouge ou Bluetooth" },
        { id: "order", label: "Commande, colis ou retour", desc: "Suivi bloqué, changement d'adresse ou bordereau" },
        { id: "billing", label: "Facture, TVA ou abonnement", desc: "Facture PDF pro, changement de carte ou résiliation" },
        { id: "warranty", label: "Panne matérielle ou pièce détachée", desc: "Garantie 3 ans, batterie, bouton ou port abîmé" }
      ]
    },
    branches: {
      audio: {
        step: "Étape 2 / 3",
        prompt: "Que constatez-vous exactement sur votre appareil ?",
        options: [
          {
            label: "Aucun son en USB-C sur ordinateur",
            desc: "L'enceinte est branchée mais muette",
            solution: {
              title: "Activer la sortie DAC 24-bit",
              steps: [
                "Double-cliquez sur la molette aluminium : l'anneau LED doit passer au blanc fixe.",
                "Vérifiez que votre câble USB-C gère les données (et non la charge seule).",
                "Sélectionnez « Onde M1 DAC » dans les réglages audio système."
              ],
              articleId: "entree-usbc"
            }
          },
          {
            label: "Le voyant clignote orange ou reste rouge",
            desc: "Signal lumineux inhabituel au démarrage",
            solution: {
              title: "Réinitialisation propre en 15 secondes",
              steps: [
                "Orange clignotant : branchez sur prise 30 W PD pendant 10 min puis testez l'appairage.",
                "Rouge fixe : débranchez le secteur 15 secondes puis maintenez la touche rouge 10 s.",
                "Si le rouge persiste après relance, déclenchez un échange standard immédiat."
              ],
              articleId: "led-orange"
            }
          },
          {
            label: "Micro-coupures en Bluetooth ou Wi-Fi",
            desc: "Son haché à plus de 3 mètres",
            solution: {
              title: "Stabiliser le flux sans perte",
              steps: [
                "Activez le mode Wi-Fi Studio depuis l'app Onde pour quitter la bande 2,4 GHz saturée.",
                "Supprimez « Onde M1 » des appareils Bluetooth et réappairez via 4 s sur la touche Signal.",
                "Passez sur le firmware 4.2.1 qui corrige les interférences multipoint."
              ],
              articleId: "appairage-multipoint"
            }
          }
        ]
      },
      order: {
        step: "Étape 2 / 3",
        prompt: "Quelle action souhaitez-vous effectuer sur votre commande ?",
        options: [
          {
            label: "Corriger l'adresse de livraison",
            desc: "Erreur de numéro, digicode ou point relais",
            solution: {
              title: "Modification d'adresse avant ou pendant transit",
              steps: [
                "Entrez votre référence (ex. OND-4855) dans l'onglet « Suivre un colis » ci-dessus.",
                "Si le statut est « En préparation », la mise à jour est immédiate et gratuite.",
                "Si le colis est déjà parti, redirigez-le vers un point relais via le lien transporteur."
              ],
              articleId: "modifier-adresse"
            }
          },
          {
            label: "Colis figé depuis plus de 48 heures",
            desc: "Aucune mise à jour de suivi récente",
            solution: {
              title: "Déclencher notre garantie transport",
              steps: [
                "Vérifiez si le transporteur attend un complément d'information douanier par e-mail.",
                "Passé 72 h ouvrées sans scan, ouvrez une demande avec votre numéro OND.",
                "Nous expédions un appareil de remplacement neuf sous 24 h ouvrées sans attendre l'enquête."
              ],
              articleId: "suivi-colis-bloque"
            }
          }
        ]
      },
      billing: {
        step: "Étape 2 / 3",
        prompt: "De quel document ou réglage s'agit-il ?",
        options: [
          {
            label: "Ajouter mon SIRET ou numéro de TVA sur une facture",
            desc: "Comptabilité entreprise ou note de frais",
            solution: {
              title: "Régénération PDF instantanée",
              steps: [
                "Allez dans Compte > Facturation > Coordonnées légales.",
                "Enregistrez votre raison sociale et numéro de TVA intracommunautaire.",
                "Retéléchargez vos factures passées : le PDF se met à jour automatiquement."
              ],
              articleId: "facture-tva"
            }
          },
          {
            label: "Mettre à jour ma carte ou changer de forfait",
            desc: "Paiement refusé ou passage en Studio Famille",
            solution: {
              title: "Mise à jour sans coupure de service",
              steps: [
                "Ajoutez votre nouvelle carte ou mandat SEPA dans Paramètres > Paiements.",
                "Cliquez sur « Régulariser » pour réactiver le prélèvement immédiatement.",
                "Le passage entre forfaits est calculé au prorata à la journée près."
              ],
              articleId: "changer-forfait"
            }
          }
        ]
      },
      warranty: {
        step: "Étape 2 / 3",
        prompt: "Quel type d'intervention matériel est nécessaire ?",
        options: [
          {
            label: "Demander un échange standard sous garantie 3 ans",
            desc: "Défaut électronique, bouton ou grille endommagée",
            solution: {
              title: "Échange atelier prioritaire sous 48 h",
              steps: [
                "Relevez le numéro de série sous le socle de votre appareil.",
                "Ouvrez un ticket en sélectionnant « Garantie & Atelier ».",
                "Nous envoyons l'appareil de remplacement avant même le retour du vôtre."
              ],
              articleId: "garantie-3-ans"
            }
          },
          {
            label: "Remplacer moi-même une pièce d'usure",
            desc: "Batterie, coussinets ou module USB-C",
            solution: {
              title: "Kit modulaire expédié sous 48 h",
              steps: [
                "Tous les modules externes s'ouvrent avec un tournevis Torx T6 standard.",
                "Commandez le module exact dans l'Atelier Pièces (gratuit si sous garantie).",
                "Votre garantie reste 100 % valide après intervention."
              ],
              articleId: "pieces-detachees"
            }
          }
        ]
      }
    }
  };

  // DOM helpers
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // State
  let activeSearchIndex = -1;
  let currentArticleId = null;

  /* ------------------------------------------------------------------------
     1. Status Popover
     ------------------------------------------------------------------------ */
  const statusBtn = $("#statusToggleBtn");
  const statusPopover = $("#statusPopover");

  if (statusBtn && statusPopover) {
    statusBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = statusPopover.hidden;
      statusPopover.hidden = !open;
      statusBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", (e) => {
      if (!statusPopover.hidden && !statusPopover.contains(e.target) && e.target !== statusBtn) {
        statusPopover.hidden = true;
        statusBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Command Search + Keyboard Shortcut (Cmd/Ctrl+K or /)
     ------------------------------------------------------------------------ */
  const searchInput = $("#helpSearchInput");
  const searchResults = $("#searchResults");
  const searchClear = $("#searchClearBtn");

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    searchClear.hidden = q.length === 0;

    if (!q) {
      searchResults.hidden = true;
      activeSearchIndex = -1;
      return;
    }

    const matches = ARTICLES.filter((a) =>
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q) ||
      a.steps.some((s) => s.toLowerCase().includes(q))
    ).slice(0, 6);

    if (matches.length === 0) {
      searchResults.innerHTML = `
        <div class="search-empty">
          <span>Aucun guide trouvé pour « <strong>${escapeHtml(query)}</strong> ».</span>
          <button type="button" class="btn-primary" data-open-ticket="${escapeHtml(query)}">Demander à l'atelier</button>
        </div>
      `;
      const btn = $("[data-open-ticket]", searchResults);
      if (btn) {
        btn.addEventListener("click", () => {
          searchResults.hidden = true;
          openTicketModal(query);
        });
      }
      searchResults.hidden = false;
      return;
    }

    searchResults.innerHTML = `
      <div class="search-results-head">
        <span>${matches.length} ${matches.length > 1 ? "résultats" : "résultat"}</span>
        <span>Entrée pour ouvrir · Échap pour fermer</span>
      </div>
      ${matches
        .map(
          (item, idx) => `
        <button type="button" class="search-item ${idx === 0 ? "is-active" : ""}" data-article-id="${item.id}" role="option">
          <div>
            <div class="search-item-title">${escapeHtml(item.title)}</div>
            <div class="search-item-excerpt">${escapeHtml(item.excerpt)}</div>
          </div>
          <span class="search-item-cat">${escapeHtml(item.category)}</span>
        </button>
      `
        )
        .join("")}
    `;

    activeSearchIndex = 0;
    $$(".search-item", searchResults).forEach((el) => {
      el.addEventListener("click", () => {
        searchResults.hidden = true;
        openArticle(el.dataset.articleId);
      });
    });

    searchResults.hidden = false;
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => renderSearchResults(searchInput.value));
    searchInput.addEventListener("focus", () => {
      if (searchInput.value.trim()) renderSearchResults(searchInput.value);
    });
    searchInput.addEventListener("keydown", (e) => {
      const items = $$(".search-item", searchResults);
      if (searchResults.hidden || items.length === 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeSearchIndex = (activeSearchIndex + 1) % items.length;
        items.forEach((el, i) => el.classList.toggle("is-active", i === activeSearchIndex));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeSearchIndex = (activeSearchIndex - 1 + items.length) % items.length;
        items.forEach((el, i) => el.classList.toggle("is-active", i === activeSearchIndex));
      } else if (e.key === "Enter" && activeSearchIndex >= 0) {
        e.preventDefault();
        const target = items[activeSearchIndex];
        searchResults.hidden = true;
        openArticle(target.dataset.articleId);
      }
    });
  }

  if (searchClear) {
    searchClear.addEventListener("click", () => {
      searchInput.value = "";
      renderSearchResults("");
      searchInput.focus();
    });
  }

  document.addEventListener("click", (e) => {
    if (searchResults && !searchResults.hidden && !$(".search-box-wrap").contains(e.target)) {
      searchResults.hidden = true;
    }
  });

  // Symptom quick chips
  $$("[data-symptom]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const mode = chip.dataset.symptom;
      if (mode === "led-orange") {
        switchBayTab("hardware");
        setLedState("orange");
        selectHotspot("led");
      } else if (mode === "order") {
        switchBayTab("orders");
        renderOrder("OND-4821");
      } else if (mode === "facture") {
        openArticle("facture-tva");
      } else if (mode === "bluetooth") {
        switchBayTab("hardware");
        selectHotspot("pair");
        openArticle("appairage-multipoint");
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. Diagnostic Bay (Hardware Anatomy + LED Simulator + Order Lookup)
     ------------------------------------------------------------------------ */
  const bayTabs = $$(".bay-tab");
  const hardwarePanel = $("#bayPanelHardware");
  const orderPanel = $("#bayPanelOrders");
  const hardwareSvg = $("#hardwareSvg");
  const inspectorTitle = $("#inspectorTitle");
  const inspectorCode = $("#inspectorCode");
  const inspectorDesc = $("#inspectorDesc");
  const inspectorLink = $("#inspectorLink");

  function switchBayTab(name) {
    bayTabs.forEach((tab) => {
      const active = tab.dataset.bayTab === name;
      tab.setAttribute("aria-selected", String(active));
    });
    if (hardwarePanel && orderPanel) {
      hardwarePanel.hidden = name !== "hardware";
      orderPanel.hidden = name !== "orders";
    }
  }

  bayTabs.forEach((tab) => {
    tab.addEventListener("click", () => switchBayTab(tab.dataset.bayTab));
  });

  function selectHotspot(key) {
    const info = HOTSPOTS[key];
    if (!info) return;
    $$(".hotspot-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.hotspot === key));
    });
    $$(".leader-group").forEach((g) => {
      g.classList.toggle("is-active", g.dataset.leader === key);
    });
    inspectorTitle.textContent = info.title;
    inspectorCode.textContent = info.code;
    inspectorDesc.textContent = info.desc;
    inspectorLink.dataset.articleId = info.articleId;
  }

  $$(".hotspot-btn").forEach((btn) => {
    btn.addEventListener("click", () => selectHotspot(btn.dataset.hotspot));
  });

  if (inspectorLink) {
    inspectorLink.addEventListener("click", () => {
      openArticle(inspectorLink.dataset.articleId || "led-orange");
    });
  }

  function setLedState(state) {
    if (hardwareSvg) hardwareSvg.setAttribute("data-led", state);
    $$(".led-pill").forEach((p) => {
      p.setAttribute("aria-pressed", String(p.dataset.ledState === state));
    });
    if (state === "orange") {
      selectHotspot("led");
      inspectorTitle.textContent = "Voyant orange clignotant";
      inspectorCode.textContent = "LED-WARN-02";
      inspectorDesc.textContent = "Indique soit une batterie sous 10 %, soit une recherche Bluetooth active (4 s sur la touche Signal).";
    } else if (state === "red") {
      selectHotspot("led");
      inspectorTitle.textContent = "Voyant rouge fixe";
      inspectorCode.textContent = "LED-ERR-09";
      inspectorDesc.textContent = "Mise en sécurité thermique ou échec de démarrage : débranchez le câble 15 s puis relancez.";
    } else {
      selectHotspot("led");
    }
  }

  $$(".led-pill").forEach((pill) => {
    pill.addEventListener("click", () => setLedState(pill.dataset.ledState));
  });

  // Order lookup
  const orderInput = $("#orderSearchInput");
  const orderForm = $("#orderLookupForm");
  const orderResultBox = $("#orderResultCard");

  function renderOrder(code) {
    const clean = (code || "").trim().toUpperCase();
    const order = ORDERS[clean];
    if (!orderResultBox) return;

    if (!order) {
      orderResultBox.innerHTML = `
        <div class="order-header">
          <div>
            <strong style="font-size:14.5px;">Référence « ${escapeHtml(clean || "—")} » introuvable</strong>
            <p class="inspector-desc" style="margin-top:4px;">Testez l'une des commandes d'exemple ci-dessus (OND-4821, OND-4790, OND-4855) ou contactez l'atelier.</p>
          </div>
        </div>
      `;
      return;
    }

    orderResultBox.innerHTML = `
      <div class="order-header">
        <div>
          <div style="font-family:var(--font-mono);font-size:12px;color:var(--ink-muted);margin-bottom:2px;">${escapeHtml(order.id)}</div>
          <strong style="font-size:14.5px;">${escapeHtml(order.item)}</strong>
          <div style="font-size:13px;color:var(--ink-muted);margin-top:3px;">${escapeHtml(order.carrier)}</div>
        </div>
        <span class="order-badge ${order.isTransit ? "is-transit" : ""}">${escapeHtml(order.status)}</span>
      </div>
      <div class="timeline" aria-label="Progression de la commande">
        ${order.steps
          .map((label, idx) => {
            const pos = idx + 1;
            const cls = pos < order.step ? "is-done" : pos === order.step ? "is-current" : "";
            return `<div class="tl-step ${cls}"><span class="tl-bar"></span><span class="tl-label">${escapeHtml(label)}</span></div>`;
          })
          .join("")}
      </div>
      <div class="order-actions">
        <button type="button" class="link-action" data-order-article="facture-tva">
          <span>Télécharger la facture PDF</span>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <button type="button" class="link-action" style="color:var(--ink);" data-order-article="modifier-adresse">
          <span>Modifier la livraison</span>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
    `;

    $$("[data-order-article]", orderResultBox).forEach((btn) => {
      btn.addEventListener("click", () => openArticle(btn.dataset.orderArticle));
    });
  }

  if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      renderOrder(orderInput.value);
    });
  }

  $$("[data-sample-order]").forEach((btn) => {
    btn.addEventListener("click", () => {
      orderInput.value = btn.dataset.sampleOrder;
      renderOrder(btn.dataset.sampleOrder);
    });
  });

  /* ------------------------------------------------------------------------
     4. Category Matrix Domain Filter + Article Links
     ------------------------------------------------------------------------ */
  const matrixGrid = $(".matrix-grid");
  $$("[data-domain-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.domainFilter;
      $$("[data-domain-filter]").forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      $$(".matrix-cell").forEach((cell) => {
        cell.hidden = target !== "all" && cell.dataset.domain !== target;
      });
      if (matrixGrid) {
        matrixGrid.classList.toggle("is-2col", target !== "all");
      }
    });
  });

  $$("[data-open-article]").forEach((btn) => {
    btn.addEventListener("click", () => openArticle(btn.dataset.openArticle));
  });

  /* ------------------------------------------------------------------------
     5. FAQ Accordion
     ------------------------------------------------------------------------ */
  $$(".faq-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const panel = document.getElementById(btn.getAttribute("aria-controls"));
      btn.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });

  /* ------------------------------------------------------------------------
     6. Obsidian Guided Troubleshooter (3-step state machine)
     ------------------------------------------------------------------------ */
  const tsContainer = $("#troubleshooterContainer");

  function renderTroubleshooterRoot() {
    if (!tsContainer) return;
    const data = TROUBLESHOOT_FLOW.root;
    tsContainer.innerHTML = `
      <div class="ts-head">
        <h3 class="ts-title">Diagnostic guidé</h3>
        <span class="ts-step-indicator">${data.step}</span>
      </div>
      <p class="ts-sub">${escapeHtml(data.prompt)}</p>
      <div class="ts-options">
        ${data.options
          .map(
            (opt) => `
          <button type="button" class="ts-opt-btn" data-ts-branch="${opt.id}">
            <div>
              <div>${escapeHtml(opt.label)}</div>
              <span class="ts-opt-desc">${escapeHtml(opt.desc)}</span>
            </div>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        `
          )
          .join("")}
      </div>
    `;
    $$("[data-ts-branch]", tsContainer).forEach((btn) => {
      btn.addEventListener("click", () => renderTroubleshooterBranch(btn.dataset.tsBranch));
    });
  }

  function renderTroubleshooterBranch(branchId) {
    const branch = TROUBLESHOOT_FLOW.branches[branchId];
    if (!branch || !tsContainer) return;
    tsContainer.innerHTML = `
      <div class="ts-head">
        <h3 class="ts-title">Diagnostic guidé</h3>
        <span class="ts-step-indicator">${branch.step}</span>
      </div>
      <p class="ts-sub">${escapeHtml(branch.prompt)}</p>
      <div class="ts-options">
        ${branch.options
          .map(
            (opt, idx) => `
          <button type="button" class="ts-opt-btn" data-ts-sol="${idx}">
            <div>
              <div>${escapeHtml(opt.label)}</div>
              <span class="ts-opt-desc">${escapeHtml(opt.desc)}</span>
            </div>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        `
          )
          .join("")}
      </div>
      <div class="ts-foot">
        <button type="button" class="ts-reset" id="tsBackBtn">Revenir au choix précédent</button>
      </div>
    `;
    $("#tsBackBtn", tsContainer).addEventListener("click", renderTroubleshooterRoot);
    $$("[data-ts-sol]", tsContainer).forEach((btn) => {
      btn.addEventListener("click", () => {
        const opt = branch.options[Number(btn.dataset.tsSol)];
        renderTroubleshooterSolution(branchId, opt.solution);
      });
    });
  }

  function renderTroubleshooterSolution(branchId, sol) {
    if (!tsContainer) return;
    tsContainer.innerHTML = `
      <div class="ts-head">
        <h3 class="ts-title">Procédure recommandée</h3>
        <span class="ts-step-indicator">Étape 3 / 3</span>
      </div>
      <div class="ts-solution">
        <h4 class="ts-solution-title">${escapeHtml(sol.title)}</h4>
        <ol class="ts-steps-list">
          ${sol.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
        </ol>
      </div>
      <div class="ts-foot">
        <button type="button" class="ts-reset" id="tsRestartBtn">Recommencer</button>
        <button type="button" class="btn-signal" style="height:38px;padding:0 16px;font-size:13px;" id="tsOpenGuideBtn">
          <span>Lire le guide complet</span>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
    `;
    $("#tsRestartBtn", tsContainer).addEventListener("click", renderTroubleshooterRoot);
    $("#tsOpenGuideBtn", tsContainer).addEventListener("click", () => openArticle(sol.articleId));
  }

  /* ------------------------------------------------------------------------
     7. Article Reader Drawer & Support Ticket Modal
     ------------------------------------------------------------------------ */
  const backdrop = $("#globalBackdrop");
  const articleDrawer = $("#articleDrawer");
  const drawerCat = $("#drawerCategory");
  const drawerTitle = $("#drawerTitle");
  const drawerMeta = $("#drawerMeta");
  const drawerContent = $("#drawerContent");
  const drawerCloseBtn = $("#drawerCloseBtn");
  const voteStatus = $("#drawerVoteStatus");

  const ticketModal = $("#ticketModal");
  const ticketCloseBtn = $("#ticketCloseBtn");
  const ticketForm = $("#ticketForm");
  const ticketConfirm = $("#ticketConfirmBox");
  const ticketSubject = $("#ticketSubjectInput");

  function closeAllOverlays() {
    if (articleDrawer) articleDrawer.hidden = true;
    if (ticketModal) ticketModal.hidden = true;
    if (backdrop) backdrop.hidden = true;
  }

  function openArticle(articleId) {
    const article = ARTICLES.find((a) => a.id === articleId) || ARTICLES[0];
    currentArticleId = article.id;
    closeAllOverlays();

    drawerCat.textContent = article.category;
    drawerTitle.textContent = article.title;
    drawerMeta.innerHTML = `<span>Lecture : ${escapeHtml(article.readTime)}</span><span>Mis à jour : ${escapeHtml(article.updated)}</span>`;
    drawerContent.innerHTML = `
      <p style="margin:0;color:var(--ink-muted);">${escapeHtml(article.excerpt)}</p>
      <ol>
        ${article.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
      </ol>
      <div class="drawer-note"><strong>Bon à savoir :</strong> ${escapeHtml(article.note)}</div>
    `;

    $$(".vote-btn", articleDrawer).forEach((b) => b.setAttribute("aria-pressed", "false"));
    if (voteStatus) voteStatus.textContent = "Ce guide vous a-t-il aidé ?";

    backdrop.hidden = false;
    articleDrawer.hidden = false;
    drawerCloseBtn.focus();
  }

  function openTicketModal(prefillSubject) {
    closeAllOverlays();
    if (ticketForm) ticketForm.hidden = false;
    if (ticketConfirm) ticketConfirm.hidden = true;
    if (ticketSubject) ticketSubject.value = prefillSubject || "";
    backdrop.hidden = false;
    ticketModal.hidden = false;
    if (ticketSubject) ticketSubject.focus();
  }

  if (drawerCloseBtn) drawerCloseBtn.addEventListener("click", closeAllOverlays);
  if (ticketCloseBtn) ticketCloseBtn.addEventListener("click", closeAllOverlays);
  if (backdrop) backdrop.addEventListener("click", closeAllOverlays);

  $$(".vote-btn", articleDrawer).forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".vote-btn", articleDrawer).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      if (btn.dataset.vote === "yes") {
        voteStatus.textContent = "Merci ! Retour enregistré.";
      } else {
        voteStatus.textContent = "Noté — un spécialiste peut vous aider ci-dessous.";
      }
    });
  });

  $$("[data-trigger-ticket]").forEach((btn) => {
    btn.addEventListener("click", () => openTicketModal(btn.dataset.triggerTicket || ""));
  });

  if (ticketForm) {
    ticketForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const randId = "SAV-" + Math.floor(2000 + Math.random() * 7999);
      const emailVal = $("#ticketEmailInput").value;
      ticketForm.hidden = true;
      ticketConfirm.hidden = false;
      ticketConfirm.innerHTML = `
        <div style="display:flex;align-items:center;gap:8px;font-weight:700;color:var(--ok);">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="8.5" stroke="currentColor" stroke-width="1.7"/><path d="M6.5 10.2l2.3 2.3 4.7-4.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span>Demande ${randId} enregistrée</span>
        </div>
        <p style="margin:0;font-size:14px;color:var(--ink-muted);">Un spécialiste de l'atelier Paris/Montréal vient de recevoir votre message. Une copie a été adressée à <strong>${escapeHtml(emailVal)}</strong> (délai estimé : 14 min).</p>
        <button type="button" class="btn-primary" id="ticketDoneBtn" style="justify-self:start;">Revenir au centre d'aide</button>
      `;
      $("#ticketDoneBtn", ticketConfirm).addEventListener("click", closeAllOverlays);
    });
  }

  /* ------------------------------------------------------------------------
     8. Language Switcher (FR / EN)
     ------------------------------------------------------------------------ */
  const LANG_DICT = {
    fr: {
      heroTitle: "Comment pouvons-nous vous débloquer\u00A0?",
      heroSub: "Recherchez par symptôme, numéro de commande ou cliquez directement sur une pièce de l'appareil ci-contre.",
      searchPlaceholder: "Ex. : voyant orange, facture TVA, retour colis, USB-C...",
      domainTitle: "Explorer par domaine",
      domainDesc: "Accès direct aux guides vérifiés par nos ingénieurs et conseillers.",
      faqTitle: "Questions les plus consultées",
      escTitle: "Besoin d'un spécialiste ou d'un suivi personnalisé ?",
      escMeta: "Équipe atelier basée à Paris et Montréal · Réponse écrite moyenne : 14 min · Ligne directe lun–ven, 9 h–19 h."
    },
    en: {
      heroTitle: "How can we get you unstuck today?",
      heroSub: "Search by symptom, order reference, or click any component on the interactive device schematic.",
      searchPlaceholder: "Try: amber light, VAT invoice, parcel delay, USB-C...",
      domainTitle: "Browse by topic",
      domainDesc: "Direct links to guides maintained by our acoustic engineers and support leads.",
      faqTitle: "Most consulted answers",
      escTitle: "Need a human engineer or order follow-up?",
      escMeta: "Workshop team in Paris & Montreal · Average written reply: 14 min · Direct studio line Mon–Fri, 9am–7pm."
    }
  };

  $$(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      const copy = LANG_DICT[lang];
      if (!copy) return;
      $$(".lang-btn").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      document.documentElement.lang = lang;
      $("#heroTitle").textContent = copy.heroTitle;
      $("#heroSub").textContent = copy.heroSub;
      if (searchInput) searchInput.placeholder = copy.searchPlaceholder;
      $("#domainTitle").textContent = copy.domainTitle;
      $("#domainDesc").textContent = copy.domainDesc;
      $("#faqTitle").textContent = copy.faqTitle;
      $("#escTitle").textContent = copy.escTitle;
      $("#escMeta").textContent = copy.escMeta;
    });
  });

  /* ------------------------------------------------------------------------
     9. Global Keyboard Shortcuts (Cmd/Ctrl+K, /, Escape)
     ------------------------------------------------------------------------ */
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (searchInput) {
        searchInput.focus();
        searchInput.select();
      }
    } else if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
      e.preventDefault();
      if (searchInput) searchInput.focus();
    } else if (e.key === "Escape") {
      if (searchResults && !searchResults.hidden) {
        searchResults.hidden = true;
      } else if (statusPopover && !statusPopover.hidden) {
        statusPopover.hidden = true;
        statusBtn.setAttribute("aria-expanded", "false");
      } else {
        closeAllOverlays();
      }
    }
  });

  // Boot interactive widgets
  renderOrder("OND-4821");
  renderTroubleshooterRoot();
})();
