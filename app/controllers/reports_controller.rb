class ReportsController < ApplicationController
  def generate_pdf
    # Récupérer les données du rapport depuis les paramètres
    report_data = JSON.parse(params[:report_data] || '{}')
    
    # Générer le PDF avec Prawn
    pdf_content = generate_network_report_pdf(report_data)
    
    # Créer le nom du fichier
    filename = "rapport_#{report_data['name']&.gsub(/\s+/, '_') || 'NetworkManager'}_#{Date.current.strftime('%Y-%m-%d')}.pdf"
    
    # Envoyer le PDF au navigateur
    send_data pdf_content, 
              filename: filename,
              type: 'application/pdf',
              disposition: 'attachment'
  end

  private

  def generate_network_report_pdf(data)
    Prawn::Document.new(page_size: 'A4', margin: [50, 50, 50, 50]) do |pdf|
      # Configuration de base
      pdf.font_families.update(
        "DejaVu" => {
          :normal => Rails.root.join("app", "assets", "fonts", "DejaVuSans.ttf").to_s,
          :bold => Rails.root.join("app", "assets", "fonts", "DejaVuSans-Bold.ttf").to_s
        }
      )
      
      begin
        pdf.font "DejaVu"
      rescue
        pdf.font "Helvetica" # Fallback si DejaVu n'est pas disponible
      end

      # === EN-TÊTE ===
      pdf.text "NetworkManager", size: 32, style: :bold, align: :center, color: "1E293B"
      pdf.move_down 10
      pdf.text "#{data['name'] || 'Rapport de Démonstration'}", size: 20, style: :bold, align: :center, color: "3B82F6"
      pdf.move_down 5
      pdf.text "Généré le #{Date.current.strftime('%d %B %Y')}", size: 12, align: :center, color: "64748B"
      pdf.text "Période d'analyse: 30 derniers jours", size: 12, align: :center, color: "64748B"
      
      # Ligne de séparation
      pdf.move_down 20
      pdf.stroke_horizontal_rule
      pdf.move_down 30

      # === RÉSUMÉ EXÉCUTIF ===
      pdf.text "Résumé Exécutif", size: 18, style: :bold, color: "1E293B"
      pdf.move_down 10
      
      pdf.text "Ce rapport présente une analyse complète de l'infrastructure réseau sur les 30 derniers jours. " +
               "L'évaluation couvre 127 équipements actifs répartis sur 8 sous-réseaux, avec un focus particulier " +
               "sur la sécurité, les performances et la disponibilité.", 
               size: 11, align: :justify

      pdf.move_down 20

      # Métriques clés en colonnes
      metrics_data = [
        ["127", "Équipements actifs"],
        ["98.7%", "Disponibilité réseau"],
        ["847 Mbps", "Débit moyen"],
        ["3", "Alertes critiques"]
      ]

      pdf.table(metrics_data, 
                column_widths: [pdf.bounds.width / 4] * 4,
                cell_style: { 
                  align: :center, 
                  padding: 15,
                  border_width: 1,
                  border_color: "E2E8F0"
                }) do
        row(0).style(background_color: "F8FAFC", font_style: :bold, size: 16, text_color: "3B82F6")
        row(1).style(size: 10, text_color: "64748B")
      end

      pdf.move_down 30

      # === INFRASTRUCTURE RÉSEAU ===
      pdf.text "Infrastructure Réseau", size: 18, style: :bold, color: "1E293B"
      pdf.move_down 10
      
      pdf.text "L'infrastructure réseau se compose de 8 sous-réseaux principaux distribués sur 3 sites géographiques. " +
               "L'architecture présente une bonne redondance avec des équipements critiques doublés sur les sites principaux.",
               size: 11, align: :justify

      pdf.move_down 15

      # Tableau des équipements
      equipment_data = [
        ["Équipement", "Adresse IP", "Type", "Statut", "Dernière activité"],
        ["Router-Core-01", "192.168.1.1", "Routeur principal", "En ligne", "Il y a 2 min"],
        ["Switch-Distrib-02", "192.168.1.10", "Commutateur de distribution", "En ligne", "Il y a 1 min"],
        ["Server-Web-01", "192.168.10.50", "Serveur web principal", "Charge élevée", "Il y a 5 min"],
        ["Firewall-DMZ-01", "192.168.100.1", "Pare-feu DMZ", "En ligne", "Il y a 3 min"],
        ["AP-Bureau-15", "192.168.20.115", "Point d'accès WiFi", "Hors ligne", "Il y a 2h"]
      ]

      pdf.table(equipment_data, 
                header: true,
                column_widths: [100, 80, 110, 90, 90],
                cell_style: { 
                  size: 9, 
                  padding: 8,
                  border_width: 1,
                  border_color: "E2E8F0"
                }) do
        row(0).style(background_color: "F1F5F9", font_style: :bold, text_color: "374151")
        columns(0..4).style(align: :left)
      end

      pdf.move_down 30

      # === ANALYSE DE SÉCURITÉ ===
      pdf.text "Analyse de Sécurité", size: 18, style: :bold, color: "1E293B"
      pdf.move_down 10
      
      pdf.text "L'audit de sécurité révèle un niveau global satisfaisant avec un score de sécurité de 87/100. " +
               "Cependant, 3 alertes critiques nécessitent une attention immédiate pour maintenir la posture de sécurité.",
               size: 11, align: :justify

      pdf.move_down 15

      # Alertes de sécurité
      alert_data = [
        ["Type", "Description", "Niveau"],
        ["Critique", "2 ports non autorisés détectés sur le réseau DMZ (ports 23 et 135)", "Élevé"],
        ["Attention", "Certificat SSL du serveur mail expire dans 15 jours", "Moyen"],
        ["Information", "5 équipements nécessitent des mises à jour de sécurité", "Faible"]
      ]

      pdf.table(alert_data, 
                header: true,
                column_widths: [80, 300, 70],
                cell_style: { 
                  size: 9, 
                  padding: 8,
                  border_width: 1,
                  border_color: "E2E8F0"
                }) do
        row(0).style(background_color: "F1F5F9", font_style: :bold)
        row(1).style(background_color: "FEF2F2") # Rouge pour critique
        row(2).style(background_color: "FFFBEB") # Orange pour attention
        row(3).style(background_color: "EFF6FF") # Bleu pour info
      end

      pdf.move_down 30

      # === PERFORMANCES RÉSEAU ===
      pdf.text "Performances Réseau", size: 18, style: :bold, color: "1E293B"
      pdf.move_down 10
      
      pdf.text "Les métriques de performance montrent une utilisation optimale de l'infrastructure avec des pics " +
               "d'activité prévisibles aux heures de bureau. La bande passante moyenne de 847 Mbps reste dans " +
               "les limites acceptables avec une marge de croissance de 23%.",
               size: 11, align: :justify

      pdf.move_down 15

      # Métriques de performance
      perf_data = [
        ["Métrique", "Valeur actuelle", "Objectif", "Tendance"],
        ["Disponibilité réseau", "98.7%", "99.5%", "+0.3%"],
        ["Temps de réponse", "2.3ms", "< 5ms", "Stable"],
        ["Débit saturé", "67%", "< 80%", "Optimal"]
      ]

      pdf.table(perf_data, 
                header: true,
                column_widths: [120, 100, 100, 100],
                cell_style: { 
                  size: 10, 
                  padding: 10,
                  border_width: 1,
                  border_color: "E2E8F0"
                }) do
        row(0).style(background_color: "F1F5F9", font_style: :bold)
      end

      pdf.move_down 30

      # === RECOMMANDATIONS ===
      pdf.text "Recommandations", size: 18, style: :bold, color: "1E293B"
      pdf.move_down 10

      pdf.text "Actions prioritaires (0-30 jours):", size: 12, style: :bold, color: "0369A1"
      pdf.move_down 5

      recommendations = [
        "Fermer immédiatement les ports 23 et 135 sur le réseau DMZ pour éliminer les risques d'intrusion",
        "Renouveler le certificat SSL du serveur mail avant expiration (15 jours restants)",
        "Réparer le point d'accès AP-Bureau-15 hors ligne depuis 2 heures"
      ]

      recommendations.each_with_index do |rec, index|
        pdf.text "#{index + 1}. #{rec}", size: 10, indent_paragraphs: 15
        pdf.move_down 5
      end

      pdf.move_down 15

      pdf.text "Améliorations à moyen terme (1-6 mois):", size: 12, style: :bold, color: "0369A1"
      pdf.move_down 5

      medium_term = [
        "Implémenter des règles QoS pour prioriser le trafic métier critique",
        "Planifier la migration IPv6 pour le réseau principal",
        "Ajouter un second lien internet pour améliorer la résilience",
        "Déployer des sondes de surveillance avancées sur les sites distants"
      ]

      medium_term.each_with_index do |rec, index|
        pdf.text "#{index + 1}. #{rec}", size: 10, indent_paragraphs: 15
        pdf.move_down 5
      end

      pdf.move_down 30

      # === CONCLUSION ===
      pdf.text "Conclusion", size: 18, style: :bold, color: "1E293B"
      pdf.move_down 10
      
      pdf.text "L'infrastructure réseau présente un état général satisfaisant avec une disponibilité " +
               "de 98.7% et des performances stables. Les 3 alertes critiques identifiées nécessitent une action " +
               "immédiate mais ne compromettent pas la stabilité globale du système.", 
               size: 11, align: :justify

      pdf.move_down 10

      pdf.text "L'architecture actuelle offre une base solide pour supporter la croissance prévue des 12 prochains mois. " +
               "L'application des recommandations proposées permettra d'atteindre l'objectif de 99.5% de disponibilité " +
               "et d'optimiser les performances pour les utilisateurs.", 
               size: 11, align: :justify

      pdf.move_down 20

      # === PIED DE PAGE ===
      pdf.stroke_horizontal_rule
      pdf.move_down 15
      
      pdf.text "NetworkManager v2.1 - Rapport généré automatiquement", 
               size: 10, align: :center, color: "64748B"
      pdf.text "Contact technique: admin@networkmanager.local", 
               size: 10, align: :center, color: "64748B"
      
      # Informations du rapport
      modules = data['modules'] || ['Infrastructure', 'Sécurité', 'Performance']
      pdf.move_down 10
      pdf.text "Modules analysés: #{modules.join(', ')} • Format: PDF • Langue: Français", 
               size: 8, align: :center, color: "64748B"
      pdf.text "Confidentialité: Usage interne uniquement", 
               size: 8, align: :center, color: "64748B"

    end.render
  end
end 